import { Row, Col, Spin } from "antd"
import { LoadingOutlined } from '@ant-design/icons';
import { Input } from 'antd';
import { useState } from "react";
import { SongApi } from "../../../infrastructure/api/songAPI";
import { searchSong } from "../../../application/song/use-cases/searchSong.use-case";
import type { Song } from "../../../domain/song/model/song.model";


export const SearchPage = () => {

  const repo = new SongApi();

  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const { Search } = Input;

  const onSearch = (event: string) => {
    console.log('esto estas buscando', event);
  }

  const onChangeInput = async (event: any) => {
    const search = event?.target?.value;
    if (search.length > 3) {
      setLoading(true);
      const s = await searchSong(repo, search);
      console.log(s);
      
      setSongs(s);
      setLoading(false);
    }
    
  }

  return (
    <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }}  />} spinning={loading} >
      <Row>
        Barra de busqueda
      </Row>
      <Row>
        <Search 
        placeholder="Busca algo" 
        onSearch={onSearch}
        onChange={onChangeInput}
        enterButton 
        />
      </Row>
      {
        songs.length > 0 &&
        <>
        <Row>
          Encontre estas rolas:
        </Row>
        {
          songs.map((song: Song) => {
            return(
              <Row wrap={false} align={'middle'}>
                <Col>
                  <img src={song.image} alt={song.name} style={{width: '50px', height: '50px'}}/>
                </Col>
                <Col style={{textAlign: 'start'}}>
                  {`${song.name} -> ${song.artist}`}
                </Col>
              </Row>
            )
          })
        }
        </>
      }
    </Spin>
  )
}