# Navegació i arquitectura

## Mapa de rutes

| Ruta | Pàgina | Càrrega | Protegida |
|---|---|---|---|
| `/` | Redirecció a `/cataleg` | - | No |
| `/cataleg` | Catàleg (cerca i filtres a la URL) | lazy (`loadComponent`) | No |
| `/cataleg/:id` | Detall del llibre (`?tab=resum\|dades`) | lazy (`loadComponent`) | No |
| `/gestio` | Gestió del catàleg | lazy (`loadChildren`) | Sí (`autenticatGuard`) |
| `/sobre` | Sobre MyLibrary | lazy (`loadComponent`) | No |
| `/login` | Accés (`?returnUrl=`) | lazy (`loadComponent`) | No |
| `**` | Redirecció a `/cataleg` | - | No |

## Ruta protegida i credencials simulades

`/gestio` està protegida per `autenticatGuard` (`src/app/guards/autenticat.guard.ts`). Si no hi ha sessió, redirigeix a `/login?returnUrl=/gestio` i, en iniciar sessió, torna a la ruta demanada.

- Usuari: `admin`
- Contrasenya: `angular2026`

La sessió es guarda en un `signal` a `src/app/services/auth.service.ts` (es perd en recarregar la pàgina).

## Carpetes

- `src/app/pages/`: una carpeta per pàgina (catàleg, detall, gestió, login, sobre). La zona de gestió té el seu fitxer de rutes (`gestio.routes.ts`).
- `src/app/components/`: components reutilitzables (barra de filtres, llista, targeta, fil d'Ariadna...).
- `src/app/services/`: serveis (llibres, historial, autenticació).
- `src/app/guards/`: guards de ruta.

## Lazy loading i precàrrega

Totes les pàgines es carreguen amb `loadComponent` o `loadChildren`. A `app.config.ts` s'usa `provideRouter(routes, withPreloading(PreloadAllModules))`: les rutes lazy es descarreguen en segon pla un cop arrencada l'aplicació.

## Rendiment

- `ChangeDetectionStrategy.OnPush` declarat explícitament a la llista i a la targeta de llibres: a Angular 22 ja és el valor per defecte, però es declara perquè la decisió sigui visible; evita revisions innecessàries i els components només s'actualitzen quan canvien els seus inputs o hi ha esdeveniments.
- Llista virtualitzada amb Angular CDK (`cdk-virtual-scroll-viewport`): només es renderitzen les targetes visibles.
- `@defer (on idle)` al panell de detall del catàleg: es dibuixa quan el navegador està lliure.
- Build amb `ng build`: la mida inicial i els chunks lazy es poden veure a la sortida del terminal.