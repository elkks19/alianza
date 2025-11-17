import PocketBase, { RecordService } from 'pocketbase';

interface baseModel {
	id: string;

	created: string;
	updated: string;
}

export interface User extends baseModel {
	email: string;
	emailVisibility: boolean;
	verified: boolean;
	nombre: string;
	avatar: string;
}

export interface Asegurado extends baseModel {
	nombre: string;
	contacto: string;
	correo: string;
	fecha_nacimiento: string;
	valor_asegurado: number;
	archivos: string[];

	seguro: Seguro;
	asegurados_relacionados: Asegurado[];

	deleted?: string;
}

export interface Seguro extends baseModel {
	nombre: string;
}

export interface DB extends PocketBase {
	collection(idOrName: string): RecordService // default fallback for any other collection
	collection(idOrName: 'asegurados'): RecordService<Asegurado>
	collection(idOrName: 'seguros'): RecordService<Seguro>
	collection(idOrName: 'users'): RecordService<User>
}
