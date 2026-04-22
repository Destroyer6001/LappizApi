import { BadRequestException, Injectable } from '@nestjs/common';
import { PersonDto } from '../dto/person-dto';
import { ApiResponseDto } from 'src/common/dto/api-response-dto';

@Injectable()
export class ClientService {
    private persons: PersonDto[] = [];

    AddPerson(personRequest: PersonDto)
    {
        const exits = this.persons.find(p => p.email == personRequest.email);

        if (exits)
        {
            throw new BadRequestException(
                ApiResponseDto.error('El correo ya está registrado'),
            );
        }

        this.persons.push(personRequest);
        return ApiResponseDto.success('Persona agregada correctamente', personRequest);
    }

    GetPersons()
    {
        return ApiResponseDto.success('Listado de personas', this.persons);
    }

}
