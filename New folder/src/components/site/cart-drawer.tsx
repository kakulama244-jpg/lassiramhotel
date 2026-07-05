"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Tag,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Banknote,
  Smartphone,
  CreditCard,
  QrCode,
  Landmark,
  Truck,
  ShieldCheck,
} from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCart } from "@/lib/cart-store"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

type Step = "cart" | "checkout" | "success"
type Payment = "COD" | "UPI" | "Card" | "DebitCard" | "NetBanking" | "QR"

const PAYMENTS: { id: Payment; label: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "COD", label: "Cash on Delivery", desc: "Pay when it arrives", icon: Banknote },
  { id: "UPI", label: "UPI", desc: "GPay / PhonePe / Paytm", icon: Smartphone },
  { id: "Card", label: "Credit Card", desc: "Visa / Mastercard / RuPay", icon: CreditCard },
  { id: "DebitCard", label: "Debit Card", desc: "All major banks", icon: CreditCard },
  { id: "NetBanking", label: "Net Banking", desc: "All Indian banks", icon: Landmark },
  { id: "QR", label: "QR Payment", desc: "Scan & pay instantly", icon: QrCode },
]

export function CartDrawer() {
  const { toast } = useToast()
  const isOpen = useCart((s) => s.isCartOpen)
  const setOpen = useCart((s) => s.setCartOpen)
  const items = useCart((s) => s.items)
  const increaseQty = useCart((s) => s.increaseQty)
  const decreaseQty = useCart((s) => s.decreaseQty)
  const removeItem = useCart((s) => s.removeItem)
  const clearCart = useCart((s) => s.clearCart)
  const subtotal = useCart((s) => s.getSubtotal())

  const [step, setStep] = React.useState<Step>("cart")
  const [coupon, setCoupon] = React.useState("")
  const [appliedCoupon, setAppliedCoupon] = React.useState<{ code: string; discount: number; desc: string } | null>(null)
  const [couponLoading, setCouponLoading] = React.useState(false)
  const [placing, setPlacing] = React.useState(false)
  const [orderId, setOrderId] = React.useState("")
  const [payment, setPayment] = React.useState<Payment>("COD")
  const [form, setForm] = React.useState({
    customerName: "", phone: "", email: "", address: "",
  })

  const discount = appliedCoupon?.discount ?? 0
  const delivery = subtotal > 0 && subtotal - discount < 499 ? 40 : 0
  const total = Math.max(0, subtotal - discount + delivery)

  // Reset to cart step when reopened
  React.useEffect(() => {
    if (isOpen) setStep((s) => (s === "success" ? "cart" : s))
  }, [isOpen])

  const applyCoupon = async () => {
    if (!coupon.trim()) return
    setCouponLoading(true)
    try {
      const res = await fetch("/api/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ couponCode: coupon, subtotal }),
      })
      const data = await res.json()
      if (data.success) {
        setAppliedCoupon({ code: coupon.toUpperCase(), discount: data.discount, desc: data.description })
        toast({ title: "Coupon applied! 🎉", description: `${data.description} — you saved ₹${Math.round(data.discount)}` })
      } else {
        toast({ title: "Invalid coupon", description: data.error, variant: "destructive" })
        setAppliedCoupon(null)
      }
    } catch {
      toast({ title: "Failed to apply coupon", variant: "destructive" })
    } finally {
      setCouponLoading(false)
    }
  }

  const placeOrder = async () => {
    if (!form.customerName || !form.phone || !form.address) {
      toast({ title: "Please fill name, phone & address", variant: "destructive" })
      return
    }
    setPlacing(true)
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          paymentMethod: payment,
          items,
          subtotal,
          delivery,
          couponCode: appliedCoupon?.code,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setOrderId(data.order.id)
        setStep("success")
        clearCart()
        setAppliedCoupon(null)
        setCoupon("")
        toast({ title: "Order placed! 🎉", description: "We'll start preparing it right away." })
      } else throw new Error(data.error)
    } catch {
      toast({ title: "Order failed", description: "Please try again.", variant: "destructive" })
    } finally {
      setPlacing(false)
    }
  }

  const close = () => {
    setOpen(false)
    setTimeout(() => {
      if (step === "success") {
        setStep("cart")
        setForm({ customerName: "", phone: "", email: "", address: "" })
      }
    }, 300)
  }

  return (
    <Sheet open={isOpen} onOpenChange={(o) => (o ? setOpen(true) : close())}>
      <SheetContent className="w-full sm:max-w-lg p-0 flex flex-col">
        <SheetHeader className="px-6 pt-6 pb-4 border-b">
          <SheetTitle className="flex items-center gap-2 font-display">
            {step === "cart" && (<><ShoppingBag className="size-5 text-brand-orange" /> Your Cart</>)}
            {step === "checkout" && (<><ArrowLeft className="size-5 cursor-pointer" onClick={() => setStep("cart")} /> Checkout</>)}
            {step === "success" && (<><CheckCircle2 className="size-5 text-green-600" /> Order Confirmed</>)}
          </SheetTitle>
        </SheetHeader>

        {/* CART STEP */}
        {step === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto scrollbar-warm px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="grid place-items-center size-20 rounded-full bg-accent mb-4">
                    <ShoppingBag className="size-9 text-muted-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-lg">Your cart is empty</h3>
                  <p className="text-sm text-muted-foreground mt-1">Add some delicious treats to get started!</p>
                  <Button
                    className="mt-5 rounded-full bg-warm-gradient text-white"
                    onClick={() => {
                      setOpen(false)
                      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
                    }}
                  >
                    Browse Menu
                  </Button>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-3 glass rounded-2xl p-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-sm leading-tight truncate">{item.name}</h4>
                          <button
                            aria-label="Remove"
                            onClick={() => removeItem(item.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors shrink-0"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        <div className="text-sm text-primary font-bold mt-0.5">₹{item.price}</div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center gap-1 bg-warm-gradient text-white rounded-full p-0.5">
                            <button
                              aria-label="Decrease"
                              onClick={() => decreaseQty(item.id)}
                              className="grid place-items-center size-7 rounded-full hover:bg-white/20"
                            >
                              <Minus className="size-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-bold tabular-nums">{item.quantity}</span>
                            <button
                              aria-label="Increase"
                              onClick={() => increaseQty(item.id)}
                              className="grid place-items-center size-7 rounded-full hover:bg-white/20"
                            >
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                          <div className="font-display font-bold">₹{item.price * item.quantity}</div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <CartFooter>
                {/* Coupon */}
                <div className="flex gap-2 mb-3">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Coupon code"
                      className="pl-9 rounded-xl h-10"
                    />
                  </div>
                  <Button
                    variant="outline"
                    onClick={applyCoupon}
                    disabled={couponLoading || !coupon.trim()}
                    className="rounded-xl h-10"
                  >
                    {couponLoading ? "…" : "Apply"}
                  </Button>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-xs text-green-600 dark:text-green-400 mb-3 px-1">
                    <span>✓ {appliedCoupon.code} applied ({appliedCoupon.desc})</span>
                    <button onClick={() => setAppliedCoupon(null)} className="hover:underline">Remove</button>
                  </div>
                )}

                <Summary subtotal={subtotal} discount={discount} delivery={delivery} total={total} />
                <Button
                  className="w-full mt-3 rounded-full bg-warm-gradient text-white shadow-warm h-12 hover:opacity-90"
                  onClick={() => setStep("checkout")}
                >
                  Proceed to Checkout <ArrowRight className="size-4" />
                </Button>
                <div className="flex items-center justify-center gap-4 mt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><ShieldCheck className="size-3.5" /> Secure</span>
                  <span className="flex items-center gap-1"><Truck className="size-3.5" /> Fast delivery</span>
                </div>
              </CartFooter>
            )}
          </>
        )}

        {/* CHECKOUT STEP */}
        {step === "checkout" && (
          <div className="flex-1 overflow-y-auto scrollbar-warm px-6 py-4">
            <div className="space-y-4">
              <div>
                <h3 className="font-display font-semibold mb-3">Delivery Details</h3>
                <div className="space-y-3">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-sm">Name *</Label>
                      <Input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} placeholder="Full name" className="rounded-xl h-11" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm">Phone *</Label>
                      <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="10-digit mobile" className="rounded-xl h-11" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">Email</Label>
                    <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="rounded-xl h-11" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">Delivery Address *</Label>
                    <Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="House no, street, area, city" className="rounded-xl h-11" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display font-semibold mb-3">Payment Method</h3>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {PAYMENTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPayment(p.id)}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl p-3 border-2 transition-all text-left",
                        payment === p.id ? "border-primary bg-accent shadow-warm" : "border-border hover:border-primary/50 glass"
                      )}
                    >
                      <div className={cn("grid place-items-center size-10 rounded-xl shrink-0", payment === p.id ? "bg-warm-gradient text-white" : "bg-accent text-foreground/70")}>
                        <p.icon className="size-5" />
                      </div>
                      <div className="leading-tight min-w-0">
                        <div className="font-semibold text-sm">{p.label}</div>
                        <div className="text-xs text-muted-foreground truncate">{p.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-4">
                <Summary subtotal={subtotal} discount={discount} delivery={delivery} total={total} compact />
              </div>

              <div className="flex gap-3 pb-2">
                <Button variant="outline" className="rounded-full h-12" onClick={() => setStep("cart")}>
                  <ArrowLeft className="size-4" /> Back
                </Button>
                <Button
                  className="flex-1 rounded-full bg-warm-gradient text-white shadow-warm h-12 hover:opacity-90"
                  onClick={placeOrder}
                  disabled={placing}
                >
                  {placing ? "Placing order…" : (<>Place Order · ₹{total} <ArrowRight className="size-4" /></>)}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* SUCCESS STEP */}
        {step === "success" && (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8 py-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="grid place-items-center size-24 rounded-full bg-green-100 dark:bg-green-900/30 mb-5"
            >
              <CheckCircle2 className="size-12 text-green-600" />
            </motion.div>
            <h3 className="font-display font-bold text-2xl">Order Placed Successfully!</h3>
            <p className="mt-2 text-muted-foreground max-w-xs">
              Thank you for your order. Your delicious treats are being prepared with love.
            </p>
            <div className="mt-5 glass rounded-2xl px-5 py-3 text-sm">
              <span className="text-muted-foreground">Order ID:</span>{" "}
              <span className="font-mono font-bold text-primary">#{orderId.slice(-8).toUpperCase()}</span>
            </div>
            <div className="mt-3 text-sm text-muted-foreground">
              Payment: <span className="font-semibold text-foreground">{PAYMENTS.find((p) => p.id === payment)?.label}</span>
            </div>
            <Button className="mt-6 rounded-full bg-warm-gradient text-white" onClick={close}>
              Continue Shopping
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

function CartFooter({ children }: { children: React.ReactNode }) {
  return <div className="border-t bg-card/80 backdrop-blur px-6 py-4">{children}</div>
}

function Summary({
  subtotal, discount, delivery, total, compact,
}: {
  subtotal: number
  discount: number
  delivery: number
  total: number
  compact?: boolean
}) {
  return (
    <div className={cn("space-y-1.5", !compact && "glass rounded-2xl p-4")}>
      <Row label="Subtotal" value={`₹${subtotal}`} />
      {discount > 0 && <Row label="Discount" value={`-₹${Math.round(discount)}`} green />}
      <Row label="Delivery" value={delivery === 0 ? "FREE" : `₹${delivery}`} green={delivery === 0} />
      <div className="border-t pt-2 mt-2 flex items-center justify-between">
        <span className="font-display font-bold">Total</span>
        <span className="font-display font-bold text-lg text-primary">₹{Math.round(total)}</span>
      </div>
    </div>
  )
}

function Row({ label, value, green }: { label: string; value: string; green?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn("font-medium", green && "text-green-600 dark:text-green-400")}>{value}</span>
    </div>
  )
}
