<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

/**
 * DatabaseSeeder
 *
 * Master seeder — runs all seeders in the correct dependency order:
 *   1. AdminSeeder      → creates the admin account
 *   2. DestinationSeeder → destinations must exist before packages
 *   3. PackageSeeder    → packages can now reference destinations (if needed)
 *
 * Run with:
 *   php artisan db:seed
 *
 * Fresh migrate + seed:
 *   php artisan migrate:fresh --seed
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            AdminSeeder::class,
            DestinationSeeder::class,
            PackageSeeder::class,
        ]);
    }
}
