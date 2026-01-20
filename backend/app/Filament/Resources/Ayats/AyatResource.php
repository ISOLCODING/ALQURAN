<?php

namespace App\Filament\Resources\Ayats;

use App\Filament\Resources\Ayats\Pages\CreateAyat;
use App\Filament\Resources\Ayats\Pages\EditAyat;
use App\Filament\Resources\Ayats\Pages\ListAyats;
use App\Filament\Resources\Ayats\Schemas\AyatForm;
use App\Filament\Resources\Ayats\Tables\AyatsTable;
use App\Models\Ayat;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use UnitEnum;

class AyatResource extends Resource
{
    protected static ?string $model = Ayat::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedDocumentText;

    protected static string|UnitEnum|null $navigationGroup = 'Al-Qur’an';

    protected static ?string $navigationLabel = 'Ayat';

    protected static ?string $modelLabel = 'Ayat';

    protected static ?string $pluralModelLabel = 'Daftar Ayat';

    protected static ?string $recordTitleAttribute = 'teks_latin';

    public static function form(Schema $schema): Schema
    {
        return AyatForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return AyatsTable::configure($table);
    }

    public static function getRelations(): array
    {
        return [];
    }

    public static function getPages(): array
    {
        return [
            'index'  => ListAyats::route('/'),
            'create' => CreateAyat::route('/create'),
            'edit'   => EditAyat::route('/{record}/edit'),
        ];
    }
}
