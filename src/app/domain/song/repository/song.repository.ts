import type { Song } from "../model/song.model";

export interface SongRepository {
  searchSong(song: string): Promise<Song[]>
}