import { cn } from "cn";

import { Price, PriceValue } from "@/components/price";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
interface ProductPrice {
  regular: number;
  sale?: number;
  currency: string;
}

interface Product {
  name: string;
  image: {
    src: string;
    alt: string;
  };
  link: string;
  description: string;
  price: ProductPrice;
  badge?: {
    text: string;
    color?: string;
  };
}

type ProductCardProps = Product;

type ProductList = Array<Product>;

const PRODUCTS_LIST: ProductList = [
  {
    name: "Episode 1: Kneel",
    image: {
      src: "/ep1_kneel.jpg",
      alt: "",
    },
    link: "https://www.facebook.com/reel/2194934104455119",
    description:
      "Everyday comfort meets bold tri-color style in this performance-driven design.",
    price: {
      regular: 499.0,
      sale: 399.0,
      currency: "USD",
    },
    badge: {
      text: "Selling fast!",
      color: "oklch(57.7% 0.245 27.325)",
    },
  },
  {
    name: "Episode 2: The Price",
    image: {
      src: "/ep2_the_price.jpg",
      alt: "",
    },
    link: "https://www.facebook.com/reel/1560183669537848",
    description:
      "A denim puffer with tonal blues, perfect for layering across seasons.",
    price: {
      regular: 180.0,
      currency: "USD",
    },
  },
  {
    name: "Episode 3: The Chessboard",
    image: {
      src: "/ep3_the_chessboard.jpg",
      alt: "",
    },
    link: "https://www.facebook.com/reel/1681108533414273",
    description:
      "A refined bag that easily switches from shoulder to crossbody or top-handle.",
    price: {
      regular: 420.0,
      currency: "USD",
    },
    badge: {
      text: "New",
    },
  },
  {
    name: "Episode 4: Check and Mate",
    image: {
      src: "/ep4_check_and_mate.jpg",
      alt: "",
    },
    link: "https://www.facebook.com/reel/1831049301270564",
    description:
      "A refined bag that easily switches from shoulder to crossbody or top-handle.",
    price: {
      regular: 420.0,
      currency: "USD",
    },
    badge: {
      text: "New",
    },
  },
];

const AD_PRODUCTS_LIST: ProductList = [
  {
    name: "AI Generated Clothing Brand Advertisement",
    image: {
      src: "/clothing_brand_ad.jpg",
      alt: "",
    },
    link: "https://drive.google.com/file/d/1XAhBtqSPtZMiHOUO2e2FkXUT13LlVv9E/view",
    description:
      "Everyday comfort meets bold tri-color style in this performance-driven design.",
    price: {
      regular: 499.0,
      sale: 399.0,
      currency: "USD",
    },
    badge: {
      text: "Selling fast!",
      color: "oklch(57.7% 0.245 27.325)",
    },
  },
];

const ANIME_PRODUCTS_LIST: ProductList = [
  {
    name: "Riff Stole The Honey",
    image: {
      src: "/riff_and_bee.jpg",
      alt: "",
    },
    link: "https://www.facebook.com/reel/2152500048690745",
    description:
      "Everyday comfort meets bold tri-color style in this performance-driven design.",
    price: {
      regular: 499.0,
      sale: 399.0,
      currency: "USD",
    },
    badge: {
      text: "Selling fast!",
      color: "oklch(57.7% 0.245 27.325)",
    },
  },
];

interface ProductList1Props {
  className?: string;
}

const ProductList1 = ({ className }: ProductList1Props) => {
  return (
    <section id="projects" className={cn("mx-auto mt-60 max-w-6xl px-6", className)}>
      <div className="container">
        <h1 className="text-center text-4xl font-bold text-neutral-900">My Projects</h1>

        <h2 className="text-xl font-semibold text-neutral-900 mt-14">AI-generated Drama Series: Kingdom of Liars</h2>

        <div className="grid place-items-center gap-6 md:grid-cols-2 xl:grid-cols-3 my-14">
          {PRODUCTS_LIST.map((item, index) => (
            <ProductCard key={`product-list-1-card-${index}`} {...item} />
          ))}
        </div>

        <h2 className="text-xl font-semibold text-neutral-900 mt-14">AI-generated Advertising Videos</h2>

        <div className="grid place-items-center gap-6 md:grid-cols-2 xl:grid-cols-3 my-14">
          {AD_PRODUCTS_LIST.map((item, index) => (
            <ProductCard key={`product-list-1-card-${index}`} {...item} />
          ))}
        </div>

        <h2 className="text-xl font-semibold text-neutral-900 mt-14">AI-generated Animation Videos</h2>

        <div className="grid place-items-center gap-6 md:grid-cols-2 xl:grid-cols-3 my-14">
          {ANIME_PRODUCTS_LIST.map((item, index) => (
            <ProductCard key={`product-list-1-card-${index}`} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({
  name,
  description,
  link,
  image,
  badge,
  price,
}: ProductCardProps) => {
  const { regular, sale, currency } = price;

  return (
    <Link
      href={link}
      target="_blank"
      className="block h-full w-full max-w-md transition-opacity hover:opacity-80"
    >
      <Card className="h-full overflow-hidden p-0">
        <CardHeader className="relative block p-0">
          <AspectRatio ratio={1.268115942} className="overflow-hidden">
            <img
              src={image.src}
              alt={image.alt}
              className="block size-full object-cover object-center"
            />
          </AspectRatio>
        </CardHeader>
        <CardContent className="flex h-full flex-col gap-4 pb-6">
          <CardTitle className="text-xl font-semibold">{name}</CardTitle>
        </CardContent>
      </Card>
    </Link>
  );
};

export { ProductList1 };
