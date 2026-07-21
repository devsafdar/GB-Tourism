<?php

namespace Database\Seeders;

use App\Models\Admin;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

/**
 * AdminSeeder
 *
 * Creates the default super-admin account.
 * Login credentials:
 *   Email    : admin@gbtourism.com
 *   Password : admin123
 *
 * Change the password immediately after first login in production.
 */
class AdminSeeder extends Seeder
{
    public function run(): void
    {
        Admin::updateOrCreate(
            ['email' => 'admin@gbtourism.com'],
            [
                'name'     => 'GB Tourism Admin',
                'password' => Hash::make('admin123'),
            ]
        );

        $this->command->info('✓ Admin seeded  →  admin@gbtourism.com  /  admin123');
    }
}
