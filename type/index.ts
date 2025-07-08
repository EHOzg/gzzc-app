export interface RequestOptions extends UniNamespace.RequestOptions {
	params?: Record<string, any>;
}

export interface ResponseData<T = any> {
	code: number;
	message: string;
	data: T;
}

export interface CustomError {
	code: number;
	message: string;
}
