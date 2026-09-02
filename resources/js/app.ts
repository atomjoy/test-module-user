import { type DefineComponent } from 'vue';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

import { createInertiaApp } from '@inertiajs/vue3';
import { initializeTheme } from '@/composables/useAppearance';
import AppLayout from '@/layouts/AppLayout.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';
import SettingsLayout from '@/layouts/settings/Layout.vue';
import { initializeFlashToast } from '@/lib/flashToast';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'Welcome':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    progress: {
        color: '#4B5563',
    },
    resolve: name => {
        // Jeśli nazwa komponentu inertia zawiera "::" (np. "User::Profile/Index")
        // Inertia::render('Blog::Website/Index'); -> Modules/Blog/Resources/Pages/Website/Index.vue
        if (name.includes('::')) {
            const [module, page] = name.split('::');
            // Szukamy pliku w katalogu konkretnego modułu            
            // return resolvePageComponent(
            //     `../../modules/${module}/Resources/Pages/${page}.vue`,                
            //     import.meta.glob<DefineComponent>('../../modules/**/Resources/Pages/**/*.vue')
            // );

            return import(`../../modules/${module}/Resources/Pages/${page}.vue`);
        }        
        // Main pages
        // return resolvePageComponent(`./pages/${name}.vue`, import.meta.glob<DefineComponent>('./pages/**/*.vue'));
        
        return import(`./pages/${name}.vue`);
    },
});

// This will set light / dark mode on page load...
initializeTheme();

// This will listen for flash toast data from the server...
initializeFlashToast();
