import { IsString, IsNotEmpty, IsNumber, IsDateString } from 'class-validator';

export class CreateAllocationDto {
    @IsString()
    @IsNotEmpty()
    projectId: string;

    @IsString()
    @IsNotEmpty()
    role: string;

    @IsNumber()
    @IsNotEmpty()
    hours: number;

    @IsDateString()
    @IsNotEmpty()
    startDate: string;

    @IsDateString()
    @IsNotEmpty()
    endDate: string;
}
