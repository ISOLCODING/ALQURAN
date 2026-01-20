<?php

namespace App\Filament\Resources\Ayats\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class AyatForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('surat_id')
                    ->relationship('surat', 'nama_latin')
                    ->searchable()
                    ->preload()
                    ->required(),
                TextInput::make('nomor_ayat')
                    ->required()
                    ->numeric(),
                Textarea::make('teks_arab')
                    ->required()
                    ->columnSpanFull(),
                Textarea::make('teks_latin')
                    ->columnSpanFull(),
                Textarea::make('teks_terjemah')
                    ->required()
                    ->columnSpanFull(),
                TextInput::make('halaman')
                    ->numeric(),
                TextInput::make('juz')
                    ->numeric(),
            ]);
    }
}
