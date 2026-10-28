import HeaderActions from './header/HeaderActions';
import LogoChip from './header/LogoChip';
import MobileNav from './header/MobileNav';
import NavLinks from './header/NavLinks';
import { useHeaderSkin } from './header/use-header-skin';
import { headerVariants, navVariants } from './header/variants';

export default function Header() {
  const skin = useHeaderSkin();

  return (
    <header className={headerVariants({ skin })}>
      <nav className={navVariants({ skin })}>
        <LogoChip skin={skin} />
        <NavLinks skin={skin} />
        <HeaderActions skin={skin} />
        <MobileNav />
      </nav>
    </header>
  );
}
