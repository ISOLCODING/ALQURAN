<?php

namespace App\Filament\Resources\PrayerTimes\Schemas;

use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class PrayerTimeForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('city')
                    ->required(),
                DatePicker::make('date')
                    ->required(),
                TextInput::make('subuh')
                    ->required(),
                TextInput::make('dzuhur')
                    ->required(),
                TextInput::make('ashar')
                    ->required(),
                TextInput::make('maghrib')
                    ->required(),
                TextInput::make('isya')
                    ->required(),
                TextInput::make('source'),
            ]);
    }
}
