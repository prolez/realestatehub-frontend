export interface ImageDTO {
    id: string;
    title: string;
    type: string;
    directus_files_id?: string;
}

export interface SrcImageDto {
  src: string;
  alt: string;
}

export interface DirectusFilesId {
    data: DataDTO;
}

export interface ImagesDTO {
    directus_files_id: {
        id: number;
        storage: string;
        private_hash: string;
        filename_disk: string;
        filename_download: string;
        title: string;
        type: string;
        uploaded_by: number;
        uploaded_on: string;
        charset: string;
        filesize: number;
        width: number;
        height: number;
        duration: number;
        embed?: null;
        folder?: null;
        description: string;
        location: string;
        tags?: (null)[] | null;
        checksum: string;
        metadata?: null;
        data: DataDTO;
    }
}

export interface DataDTO {
    full_url: string;
    url: string;
    asset_url: string;
    thumbnails?: (ThumbnailsDTO)[] | null;
    embed?: null;
}

export interface ThumbnailsDTO {
    key: string;
    url: string;
    relative_url: string;
    dimension: string;
    width: number;
    height: number;
}
