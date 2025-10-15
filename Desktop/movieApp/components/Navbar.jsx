'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import logo from '@/assets/logo.png';
import { usePathname, useRouter } from 'next/navigation';
import {
  Menu, LogOut, LogIn, User, Search, Bookmark, Heart, Clock, CreditCard, Globe, Film, Tv,
  ChevronUp, ChevronDown
} from 'lucide-react';
import { SignedIn, SignedOut, UserButton, useClerk } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';



const navItems = [
  { name: 'Home', href: '/home', icon: <Globe size={18} className="mr-4" /> },
  { name: 'Movies', href: '/movie', icon: <Film size={18} className="mr-4" /> },
  { name: 'TV Shows', href: '/tv', icon: <Tv size={18} className="mr-4" /> },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut, openUserProfile } = useClerk();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);



  const handleSearchClick = () => {
    router.push('/search');
  };
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/users/current');
        const data = await res.json();

        if (res.ok) {
          setUser(data);
        } else {
          console.warn('User not authenticated:', data.error);
          setUser(null);
        }
      } catch (err) {
        console.error('Failed to fetch user:', err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);


  if (loading) return <p className="text-center p-4">Loading...</p>;

  return (
    <nav className="sticky top-0 z-50 bg-neutral-600 backdrop-blur border-b border-neutral-700">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center space-x-2">
          <Image src={logo} alt="logo" width={120} priority />
        </Link>
        <div className="hidden md:flex items-center space-x-3 font-medium text-sm">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={`hover:text-blue-400 ${pathname === item.href ? 'text-blue-500' : 'text-white'}`}>
                {item.name}
              </Button>
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSearchClick}
            className="text-white hover:text-blue-400">
            <Search className="w-5 h-5" />
          </Button>

          <SignedIn>
            <Link href="/admin" className="text-white hover:text-blue-400">Dashboard</Link>
            <UserButton afterSignOutUrl="/">

              <UserButton.MenuItems>
                <UserButton.Action
                  label={`Watchlist (${user?.watchlist?.length || 0})`}
                  labelIcon={<Bookmark size={18} />}
                  onClick={() => router.push('/watchlist')} />
              </UserButton.MenuItems>
              <UserButton.MenuItems>
                <UserButton.Action
                  label={`Favorites (${user?.favorites?.length || 0})`}
                  labelIcon={<Heart size={18} />}
                  onClick={() => router.push('/favorites')} />
              </UserButton.MenuItems>
              <UserButton.MenuItems>
                <UserButton.Action
                  label={`Subscription: ${user?.subscriptions?.[0]?.plan || 'Free'}`}
                  labelIcon={<CreditCard size={18} />}
                  onClick={() => router.push('/subscription')} />
              </UserButton.MenuItems>
              <UserButton.MenuItems>
                <UserButton.Action
                  label={`History (${user?.history?.length || 0})`}
                  labelIcon={<Clock size={18} />}
                  onClick={() => router.push('/history')} />
              </UserButton.MenuItems>
            </UserButton>
          </SignedIn>
          <SignedOut>
            <Link
              href="/auth/sign-in"
              className="bg-white px-1 py-1 rounded-lg text-black font-semibold hover:brightness-110">
              <LogIn className="inline w-5 h-5 mr-1" />
              Sign In
            </Link>
          </SignedOut>
        </div>

        {/*---------- Mobile Menu---------- */}
        <div className="md:hidden flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSearchClick}
            className="text-white hover:text-blue-400">
            <Search className="w-5 h-5" />
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Menu">
                <Menu size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-neutral-900 text-white">
              <SheetHeader>
                <SheetTitle className="flex justify-between items-center text-lg">
                </SheetTitle>
              </SheetHeader>

              <SignedIn>
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-3">
                    <UserButton appearance={{ elements: { rootBox: 'h-8 w-8' } }} />
                    <span className="text-sm font-medium">
                      {user?.email || user?.primaryEmailAddress?.emailAddress || 'No Email'}
                    </span>
                  </div>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    aria-label="Toggle user menu">
                    {userMenuOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                </div>

                {userMenuOpen && (
                  <div className="flex flex-col mt-3 mx-8 space-y-4 px-4">
                    <button
                      onClick={() => { router.push('/watchlist'); setMobileMenuOpen(false); }}
                      className="w-full text-left hover:text-blue-400">
                      <Bookmark size={16} className="inline mr-2" />
                      Watchlist ({user?.watchlist?.length || 0})
                    </button>
                    <button
                      onClick={() => { router.push('/favorites'); setMobileMenuOpen(false); }}
                      className="w-full text-left hover:text-blue-400">
                      <Heart size={16} className="inline mr-2" />
                      Favorites ({user?.favorites?.length || 0})
                    </button>
                    <button
                      onClick={() => { router.push('/history'); setMobileMenuOpen(false); }}
                      className="w-full text-left hover:text-blue-400">
                      <Clock size={16} className="inline mr-2" />
                      History ({user?.history?.length || 0})
                    </button>
                    <button
                      onClick={() => { router.push('/subscription'); setMobileMenuOpen(false); }}
                      className="w-full text-left hover:text-blue-400">
                      <CreditCard size={16} className="inline mr-2" />
                      Subscription: {user?.subscriptions?.[0]?.plan || 'Free'}
                    </button>

                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        openUserProfile();
                      }}
                      className="w-full text-left hover:text-blue-400 mt-2">
                      <User size={16} className="inline mr-2" />
                      Manage Account
                    </button>
                    <button
                      onClick={async () => {
                        await signOut();
                        router.push('/');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-left hover:text-red-400 mt-2">
                      <LogOut size={16} className="inline mr-2" />
                      Sign Out
                    </button>
                  </div>
                )}
              </SignedIn>

              <nav className="flex flex-col mt-3 mx-7 space-y-4 px-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center text-lg ${pathname === item.href ? 'text-blue-500 font-semibold' : 'text-gray-300'}`}>
                    {item.icon}{item.name}
                  </Link>
                ))}
              </nav>

              <SignedOut>
                <Link
                  href="/auth/sign-in"
                  className="block bg-white px-4 py-2 rounded-lg mt-20 text-black font-semibold 
                  hover:brightness-110 text-center" >
                  <LogIn className="inline w-5 h-5 mr-1" />
                  Sign In
                </Link>
              </SignedOut>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
