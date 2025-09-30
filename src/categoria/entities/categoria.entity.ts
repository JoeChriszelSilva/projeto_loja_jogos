import { Produto } from '../../Produto/entities/produto.entity';
import { IsNotEmpty } from 'class-validator';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'tb_categorias' })
export class Categoria {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @Column({ length: 255, nullable: false })
  categoria: string;

  @OneToMany(() => Produto, (produto) => produto.categoria)
  produtos: Produto[];
}
