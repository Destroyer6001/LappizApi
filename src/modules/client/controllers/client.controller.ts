import { Controller, Post, Body, Get } from '@nestjs/common';
import { ClientService } from '../services/client.service';
import { PersonDto } from '../dto/person-dto';

@Controller('client')
export class ClientController {

    constructor (private readonly clientService: ClientService)
    {

    }

    @Post('addPerson')
    AddPerson(@Body() body: PersonDto)
    {
        return this.clientService.AddPerson(body);
    }

    @Get('getPersons')
    GetPersons()
    {
        return this.clientService.GetPersons();
    }
}
