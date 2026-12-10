use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::inertia::{self, Inertia, Page, props};
use laravel::model::create;
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::validation::ValidRequest;

use crate::http::handlers::dashboard;
use crate::models::User;

// ---------------------------------------------------------------------------
// Formularios (estructuras con reglas de validación)
// ---------------------------------------------------------------------------

/// Datos del formulario de login.
#[laravel::input]
#[validate(anyone)]
pub struct Login {
    // Se pasa a minúsculas antes de validar, para que coincida con la base de datos
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,
    #[validate(required)]
    password: Password,
    #[serde(default)]
    remember: bool,
}

/// Datos del formulario de registro.
#[laravel::input]
#[validate(anyone)]
pub struct SignUp {
    #[validate(required, max_length(255))]
    name: String,
    // unique(User::email) rechaza correos que ya tienen cuenta
    #[transform(lowercase)]
    #[validate(required, email, unique(User::email))]
    email: String,
    // confirmed exige que exista el campo password_confirmation con el mismo valor
    #[validate(required, password, confirmed)]
    password: Password,
}

// ---------------------------------------------------------------------------
// Login
// ---------------------------------------------------------------------------

/// Muestra la página de login (la guardia redirige aquí a los visitantes).
#[laravel::auth::page(login)]
pub async fn show_login() -> Page {
    inertia::render("auth/Login", props! {})
}

/// Procesa el login con límite de intentos fallidos.
pub async fn login(auth: Auth<User>, login: ValidRequest<Login>) -> laravel::Result<Redirect> {
    let limit = Limit::per_minute(5);

    // Clave del contador: correo + IP del visitante
    let key = format!("login:{}|{}", login.email.to_lowercase(), login.request().ip());

    // Si ya superó el límite, se rechaza antes de revisar la clave
    rate_limit::check(&key, limit).await??;

    if let Err(error) = auth
        .attempt(&login.email, &login.password)
        .remember(login.remember)
        .await
    {
        // Solo los intentos fallidos suman al contador
        rate_limit::hit(&key, limit).await?;
        return Err(error);
    }

    // Login correcto: se reinicia el contador
    rate_limit::clear(&key).await?;

    Ok(Redirect::intended(dashboard::show, ()))
}

// ---------------------------------------------------------------------------
// Registro
// ---------------------------------------------------------------------------

/// Muestra la página de registro.
pub async fn show_register() -> Page {
    inertia::render("auth/Register", props! {})
}

/// Crea el usuario (create! guarda la contraseña con hash) e inicia sesión.
pub async fn register(auth: Auth<User>, Valid(form): Valid<SignUp>) -> laravel::Result<Redirect> {
    let user = create!(User {
        name: &form.name,
        email: &form.email,
        password: &form.password,
    })
    .await?;

    auth.login(&user).await?;

    Ok(redirect!(dashboard::show))
}

// ---------------------------------------------------------------------------
// Cierre de sesión
// ---------------------------------------------------------------------------

/// Cierra la sesión y limpia el historial cifrado del navegador.
pub async fn logout(auth: Auth<User>, inertia: Inertia) -> laravel::Result<Redirect> {
    auth.logout().await?;

    inertia.clear_history();

    Ok(Redirect::to("/"))
}
