<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'superadmin@example.com'], // Identifier
            [
                'name' => 'Super Admin',
                'role' => 'super_admin', // Sesuaikan dengan enum di migration
                'password' => Hash::make('super123'),
                'email_verified_at' => now(),
                'is_active' => true,
            ]
        );
    }
}
