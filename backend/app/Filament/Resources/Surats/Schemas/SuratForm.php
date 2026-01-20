<?php

namespace App\Filament\Resources\Surats\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class SuratForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('nomor')
                    ->required()
                    ->numeric(),
                TextInput::make('nama_arab')
                    ->required(),
                TextInput::make('nama_latin')
                    ->required(),
                TextInput::make('jumlah_ayat')
                    ->required()
                    ->numeric(),
                Select::make('tempat_turun')
                    ->options(['mekah' => 'Mekah', 'madinah' => 'Madinah'])
                    ->required(),
                TextInput::make('arti')
                    ->required(),
                Textarea::make('deskripsi')
                    ->columnSpanFull(),
            ]);
    }
}
