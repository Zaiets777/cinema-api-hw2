import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Showing } from '../../showings/entities/showing.entity';
import { BookingSeat } from './booking-seat.entity';

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'showing_id', type: 'uuid', nullable: false })
  showingId: string;

  @Column({ name: 'total_price', type: 'integer', nullable: false })
  totalPrice: number;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @ManyToOne(() => Showing, (showing) => showing.bookings, { nullable: false })
  @JoinColumn({ name: 'showing_id' })
  showing: Showing;

  @OneToMany(() => BookingSeat, (seat) => seat.booking)
  seats: BookingSeat[];
}