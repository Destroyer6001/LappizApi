export class ApiResponseDto<T> {
    success:boolean;
    message: string;
    data: T|null;
    timestamp:Date;

    constructor (success: boolean, message: string, data: T|null)
    {
        this.success = success;
        this.message = message;
        this.data = data;
        this.timestamp = new Date();
    }

    static success<T>(message: string, data: T)
    {
        return new ApiResponseDto(true, message, data);
    }

    static error<T>(message: string)
    {
        return new ApiResponseDto(false, message, null);
    }
}
