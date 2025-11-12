import Image from "next/image";
import { Product } from "@/types/dashboard";

interface ProductCellProps {
  product: Product;
}

const ProductCell = ({ product }: ProductCellProps) => {
  return (
    <div className='flex gap-2 items-center'>
      <Image
        src={product.image}
        alt={product.name}
        width={24}
        height={24}
        className='w-6 h-6 rounded-full border border-border-table-productImage object-cover'
      />
      <div className='flex flex-col gap-1'>
        <p className='text-sm text-text-primary font-normal'>{product.name}</p>
        <p className='text-[11px] text-text-table-orderId font-normal text-left'>
          {product.orderId}
        </p>
      </div>
    </div>
  );
};

export default ProductCell;
