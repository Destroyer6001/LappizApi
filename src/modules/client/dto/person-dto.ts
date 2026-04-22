import { IsEmail, IsNotEmpty, MinLength } from "class-validator";


export class PersonDto {
    @IsNotEmpty({message: 'El nombre es obligatorio'})
    @MinLength(3, {message: 'El nombre debe tener mas de 3 caracteres'})
    name:string;

    @IsNotEmpty({message: 'El correo electronico es obligatorio'})
    @IsEmail({}, {message: 'Debe ser un correo valido'})
    email:string;
}
