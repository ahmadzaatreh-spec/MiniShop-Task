import { Link } from "react-router-dom";

import Button from "./shared/Button";
import Input from "./shared/Input";

type HeaderProps = {
  search: string;
  cartCount: number;
  onSearchChange: (value: string) => void;
  onCartOpen: () => void;
};

export default function Header({
  search,
  cartCount,
  onSearchChange,
  onCartOpen
}: HeaderProps) {
  return (
    <header className="header">
      <Link to="/" className="logo">
        Mini<span>Shop</span>
      </Link>

      <Input
        id="product-search"
        type="search"
        className="search-input"
        placeholder="Search products..."
        aria-label="Search products"
        value={search}
        onChange={event =>
          onSearchChange(event.target.value)
        }
      />

      <Button
        id="cart-trigger"
        className="cart-button"
        onClick={onCartOpen}
        aria-label={`Open cart, ${cartCount} items`}
      >
        Cart <span>{cartCount}</span>
      </Button>
    </header>
  );
}