import { ProgramDTO } from './program.dto';

export interface ZipCodeGroups {
  name: string;
  zipCodes: ZipCodeDTO[];
}

export interface ZipCodeDTO {
  name: string;
  slug: string;
  code: number;
}

export interface LocationDTO {
  id: number;
  city: string;
  city_slug: string;
  zipcode: string;
  insee?: string;
  department?: DepartmentDTO;
  programs: ProgramDTO[];
}

export interface DepartmentDTO {
  id: number;
  name: string;
  name_slug: string;
  code: number;
}
