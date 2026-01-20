<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('ayats', function (Blueprint $table) {
            $table->id();
            $table->foreignId('surat_id')->constrained('surats')->cascadeOnDelete();
            $table->integer('nomor_ayat');
            $table->text('teks_arab');
            $table->text('teks_latin')->nullable();
            $table->text('teks_terjemah');
            $table->integer('halaman')->nullable();
            $table->integer('juz')->nullable();
            $table->timestamps();

            $table->index(['surat_id', 'nomor_ayat']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ayats');
    }
};
