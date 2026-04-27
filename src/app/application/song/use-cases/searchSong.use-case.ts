import type { SongRepository } from "../../../domain/song/repository/song.repository";

export const searchSong = (repo: SongRepository, song: string) => {
  return repo.searchSong(song);
}