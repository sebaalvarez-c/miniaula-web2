import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique } from 'typeorm';
import { Inscripcion } from './inscripcion.entity';

@Entity('progreso')
@Unique(['inscripcionId', 'leccionId'])
// Cada fila guarda el avance de una matrícula en una lección concreta.
export class Progreso {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  inscripcionId: string;

  @Column()
  leccionId: string;

  @Column({ default: false })
  completada: boolean;

  @Column({ default: 0 })
  intentos: number;

  @Column({ nullable: true, type: 'float' })
  mejorNota: number;

  @ManyToOne(() => Inscripcion, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'inscripcionId' })
  inscripcion: Inscripcion;
}
