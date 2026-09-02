<?php

use App\Providers\AppServiceProvider;
use App\Providers\FortifyServiceProvider;
use Mod\User\UserServiceProvider;

return [
    // Laravel
    AppServiceProvider::class,
    FortifyServiceProvider::class,
    // Modules
    UserServiceProvider::class
];
