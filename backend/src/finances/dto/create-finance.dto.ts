import { IsString, IsNotEmpty, IsNumber, IsDateString, IsBoolean, IsOptional } from 'class-validator';

export class CreateFinanceDto {
    @IsString()
    @IsNotEmpty()
    projectId: string;

    @IsString()
    @IsNotEmpty()
    category: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsNumber()
    @IsNotEmpty()
    amount: number;

    @IsDateString()
    @IsNotEmpty()
    date: string;

    @IsBoolean()
    @IsOptional()
    received?: boolean;
}
