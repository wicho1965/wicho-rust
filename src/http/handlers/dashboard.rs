use laravel::auth::Authenticated;
use laravel::inertia::{self, Page, props};

use crate::models::User;

/// Panel del usuario. Solo entra quien tiene sesión iniciada;
/// `#[laravel::auth::page(home)]` marca esta página como "inicio" tras el login.
#[laravel::auth::page(home)]
pub async fn show(user: Authenticated<User>) -> Page {
    inertia::render("Dashboard", props! { "name" => &user.name })
}
