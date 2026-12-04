import { ReactNode } from 'react';
import ServiceCard from './ServiceCard';

interface BtpServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  services: string[];
  image: string;
  delay?: number;
}

const BtpServiceCard = (props: BtpServiceCardProps) => <ServiceCard {...props} listTitle="Prestations" />;

export default BtpServiceCard;
