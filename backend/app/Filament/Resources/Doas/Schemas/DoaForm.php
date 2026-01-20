<?php

namespace App\Filament\Resources\Doas\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class DoaForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('title')
                    ->required(),
                TextInput::make('category')
                    ->required(),
                Textarea::make('arabic_text')
                    ->required()
                    ->columnSpanFull(),
                Textarea::make('latin_text')
                    ->required()
                    ->columnSpanFull(),
                Textarea::make('translation_id')
                    ->required()
                    ->columnSpanFull(),
                TextInput::make('source'),
            ]);
    }
}
