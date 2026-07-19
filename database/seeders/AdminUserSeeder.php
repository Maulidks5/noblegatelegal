<?php

namespace Database\Seeders;

use App\Models\AdminUser;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = env('ADMIN_EMAIL');
        $password = env('ADMIN_PASSWORD');

        if (! $email || ! $password) {
            $this->command?->warn('AdminUserSeeder skipped: set ADMIN_EMAIL and ADMIN_PASSWORD explicitly.');

            return;
        }

        AdminUser::updateOrCreate(
            ['email' => $email],
            [
                'name' => env('ADMIN_NAME', 'Noblegate Administrator'),
                'password' => $password,
                'role' => 'admin',
                'is_active' => true,
            ],
        );
    }
}
