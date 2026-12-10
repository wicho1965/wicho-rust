use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::http::handlers::{auth, dashboard, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    // Solo para visitantes: si ya hay sesión, redirige al panel
    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
        route.get("/register", auth::show_register);
        route.post("/register", auth::register);
    });

    // Solo para usuarios con sesión: si no hay sesión, redirige al login
    route.middleware(Authenticate).group(|route| {
        route.get("/dashboard", dashboard::show);
        route.post("/logout", auth::logout);
    });

    route.fallback(async || laravel::abort(404));
}
