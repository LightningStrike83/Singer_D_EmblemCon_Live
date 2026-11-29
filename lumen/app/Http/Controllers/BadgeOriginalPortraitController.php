<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\BadgeOriginalPortrait;


class BadgeOriginalPortraitController extends Controller {
    /**
     * Create a new controller instance.
     *
     * @return void
     */

     public function getCharacters() {
        $characters = BadgeOriginalPortrait::select('id', 'name')->orderBy('name', 'asc')->get();
        return response()->json($characters);
    }
}

