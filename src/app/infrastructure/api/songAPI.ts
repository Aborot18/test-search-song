import axios from "axios";
import type { Song } from "../../domain/song/model/song.model";
import type { SongRepository } from "../../domain/song/repository/song.repository";

export class SongApi implements SongRepository {

  async searchSong(song: string): Promise<Song[]> {
    try {
      const resposne = await axios.get(`http://127.0.0.1:8000/songs/suggestions?q=${song}`);
      const data = resposne.data;
      return data.map((s: any) => {
        return {
          name: s.name,
          artist: s.artist,
          image: s.image
        }
      });
    } catch(e) {
      console.error('Hubo un error');
      return []
    }
  }
}