import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './product.entity'; // Verifica que el archivo se llame exactamente así
import { AppController } from './app.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1234', // Tu contraseña de pgAdmin
      database: 'salescore_db',
      entities: [Product],
      synchronize: true, // Esto crea la tabla automáticamente
    }),
    TypeOrmModule.forFeature([Product]),
  ],
  controllers: [AppController],
})
export class AppModule {}