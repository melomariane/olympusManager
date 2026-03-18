import { IsString, IsNotEmpty, IsNumber, IsDateString, IsBoolean, IsOptional } from 'class-validator';

export class CreateFinanceDto {
    @IsString()
    @IsNotEmpty()
    projectId: string;

    @IsString()
    @IsNotEmpty()
    rubrica: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsNumber()
    @IsNotEmpty()
    plannedAmount: number;

    @IsNumber()
    @IsNotEmpty()
    actualAmount: number;

    @IsDateString()
    @IsNotEmpty()
    date: string;

    @IsBoolean()
    @IsOptional()
    received?: boolean;
}
