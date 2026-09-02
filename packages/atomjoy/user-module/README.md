# Laravel Package

To tylko przyklad jak pisac komponent lokalny. Tutaj nie działa i nie jest podłączony w composer.json!

## Konfiguracja

Dodaj w głównym pliku composer.json aplikacji.

```json
{
    "repositories": [
        {
            "type": "path",
            "url": "packages/atomjoy/user-module",
            "options": {
                "symlink": true
            }
        }
    ],
    "require": {
        "php": "^8.4",
        "laravel/framework": "^13.0",
        "atomjoy/user-module": "*"
    }
}
```

## Aktualizuj

```sh
composer update
```
