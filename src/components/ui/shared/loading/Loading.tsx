import { LoaderCircle } from 'lucide-react';
import { LoadingProps } from './loading.types';
import {cn} from "@/lib/utils";
import styles from './loading.module.scss';

export function Loading( props: LoadingProps) {
  const {full} = props;

  return (

      <div className={cn(styles.content, full && styles.fullContent)}> 
        <LoaderCircle className={styles.spinner} />
      <p>Perate we</p>
      
      </div>
  )
}
