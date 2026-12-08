import { shopInfo } from './chaatCorner.data'

export function ChaatFooter() {
  return (
    <footer className="border-t border-[#3b1f12]/10 bg-[#fff3e0] py-8 text-center text-sm text-[#6b3a22]">
      <p className="font-bold text-[#3b1f12]">{shopInfo.name}</p>
      <p className="mt-1">
        {shopInfo.city}, {shopInfo.state} · {shopInfo.phone}
      </p>
      <p className="mt-3 text-xs text-[#6b3a22]/70">
        &copy; {new Date().getFullYear()} {shopInfo.name}. All rights reserved.
      </p>
    </footer>
  )
}
