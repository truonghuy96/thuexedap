import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bike, Clock, ShoppingCart, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { motion as m } from 'framer-motion';

const BikesPage = ({ user, onLogout }) => {
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [bikes, setBikes] = useState([]);
    const [selectedBike, setSelectedBike] = useState(null);
    const [hours, setHours] = useState(1);
    const [isRentDialogOpen, setIsRentDialogOpen] = useState(false);
    const [deliveryOption, setDeliveryOption] = useState('pickup');
    const [address, setAddress] = useState('');
    const { toast } = useToast();

    // Khởi tạo xe mặc định
    useEffect(() => {
        const defaultBikes = [
            { id: 1, name: 'Xe Đạp Thể Thao Pro', type: 'Thể thao', price: 50000, available: true, image: '/image/xe1.jpg' },
            { id: 2, name: 'Xe Đạp Đường Phố', type: 'Đường phố', price: 70000, available: true, image: '/image/xe2.jpg' },
            { id: 3, name: 'Xe Đạp Đôi', type: 'Đôi', price: 100000, available: true, image: '/image/xe3.jpg' },
            { id: 4, name: 'Xe Đạp Touring', type: 'Du lịch', price: 60000, available: true, image: '/image/xe4.jpg' },
            { id: 5, name: 'Xe Đạp Gấp', type: 'Gấp gọn', price: 45000, available: true, image: '/image/xe6.jpg' },
            { id: 6, name: 'Xe Đạp BMX', type: 'BMX', price: 55000, available: true, image: '/image/xe5.jpg' }
        ];
        setBikes(defaultBikes);
        localStorage.setItem('bikes', JSON.stringify(defaultBikes));
    }, []);

    const openDialog = (bike) => {
        setSelectedBike(bike);
        setHours(1);
        setDeliveryOption('pickup');
        setAddress('');
        setPaymentMethod('cash');
        setIsRentDialogOpen(true);
    };

    const handleConfirmRent = () => {
        if (deliveryOption === 'delivery' && !address.trim()) {
            toast({ title: 'Lỗi', description: 'Vui lòng nhập địa chỉ giao xe.', variant: 'destructive' });
            return;
        }

        const rental = {
            id: Date.now(),
            bikeId: selectedBike.id,
            bikeName: selectedBike.name,
            userEmail: user.email,
            hours,
            total: selectedBike.price * hours,
            paymentMethod,
            date: new Date().toISOString(),
            status: 'active',
            delivery: {
                option: deliveryOption,
                address: deliveryOption === 'delivery' ? address : 'Nhận tại bãi'
            }
        };

        const rentals = JSON.parse(localStorage.getItem('rentals') || '[]');
        rentals.push(rental);
        localStorage.setItem('rentals', JSON.stringify(rentals));

        toast({
            title: 'Thuê xe thành công!',
            description: `Bạn đã thuê ${selectedBike.name} trong ${hours} giờ. Thanh toán: ${
                paymentMethod === 'cash' ? 'Tiền mặt' : paymentMethod === 'vnpay' ? 'VNPay' : 'MoMo'
            }.`,
        });

        // Reset state
        setIsRentDialogOpen(false);
        setHours(1);
        setDeliveryOption('pickup');
        setAddress('');
        setPaymentMethod('cash');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Helmet>
                <title>Danh Sách Xe - Cho Thuê Xe Đạp</title>
                <meta name="description" content="Xem và thuê các loại xe đạp chất lượng cao" />
            </Helmet>

            {/* Navbar */}
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link to="/" className="flex items-center gap-2">
                            <Bike className="w-8 h-8 text-green-600" />
                            <span className="text-xl font-bold text-gray-900">BikeRental</span>
                        </Link>
                        <div className="flex items-center gap-4">
                            <Link to="/my-rentals">
                                <Button variant="ghost" className="gap-2">
                                    <ShoppingCart className="w-5 h-5" /> Xe Của Tôi
                                </Button>
                            </Link>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="gap-2">
                                        <User className="w-5 h-5" /> {user.name}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem asChild>
                                        <Link to="/profile">Hồ sơ</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={onLogout} className="text-red-500">Đăng xuất</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Bike List */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Danh Sách Xe Đạp</h1>
                    <p className="text-gray-600">Chọn xe phù hợp với nhu cầu của bạn</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bikes.map((bike, index) => (
                        <motion.div
                            key={bike.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
                        >
                            <img
                                src={bike.image}
                                alt={bike.name}
                                className="w-full h-56 object-cover"
                                onError={e => { e.target.src = '/image/fallback.jpg'; }}
                            />
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-2">
                                    <h3 className="text-xl font-semibold text-gray-900">{bike.name}</h3>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${bike.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {bike.available ? 'Có sẵn' : 'Đã thuê'}
                  </span>
                                </div>
                                <p className="text-gray-600 text-sm mb-4">{bike.type}</p>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-2xl font-bold text-green-600">{bike.price.toLocaleString()}đ</p>
                                        <p className="text-gray-500 text-sm">/ giờ</p>
                                    </div>

                                    <Dialog open={isRentDialogOpen && selectedBike?.id === bike.id} onOpenChange={setIsRentDialogOpen}>
                                        <DialogTrigger asChild>
                                            <Button onClick={() => openDialog(bike)} disabled={!bike.available} className="gap-2">
                                                <Clock className="w-4 h-4" /> Thuê Ngay
                                            </Button>
                                        </DialogTrigger>

                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Thuê {selectedBike?.name}</DialogTitle>
                                            </DialogHeader>

                                            <div className="space-y-6">

                                                {/* Thông tin thuê */}
                                                <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
                                                    <h4 className="font-semibold mb-2">Thông tin thuê</h4>
                                                    <div className="flex justify-between mb-2">
                                                        <span>Giá thuê:</span>
                                                        <span className="font-semibold">{selectedBike?.price.toLocaleString()}đ/giờ</span>
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <Label>Số giờ</Label>
                                                        <Input
                                                            type="number"
                                                            min="1"
                                                            value={hours}
                                                            onChange={e => setHours(parseInt(e.target.value) || 1)}
                                                            className="w-24"
                                                        />
                                                    </div>
                                                </div>

                                                {/* Hình thức nhận xe */}
                                                <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
                                                    <h4 className="font-semibold mb-2">Hình thức nhận xe</h4>
                                                    <RadioGroup value={deliveryOption} onValueChange={setDeliveryOption} className="flex gap-4 mt-2">
                                                        <div className="flex items-center gap-2">
                                                            <RadioGroupItem value="pickup" id="pickup" />
                                                            <Label htmlFor="pickup">Nhận tại bãi</Label>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <RadioGroupItem value="delivery" id="delivery" />
                                                            <Label htmlFor="delivery">Giao tận nơi</Label>
                                                        </div>
                                                    </RadioGroup>

                                                    {deliveryOption === 'delivery' && (
                                                        <m.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-2">
                                                            <Label>Địa chỉ giao xe</Label>
                                                            <Input placeholder="Nhập địa chỉ của bạn" value={address} onChange={e => setAddress(e.target.value)} />
                                                        </m.div>
                                                    )}
                                                </div>

                                                {/* Thanh toán */}
                                                <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
                                                    <h4 className="font-semibold mb-2">Thanh toán</h4>
                                                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="flex flex-col gap-2 mt-2">
                                                        <div className="flex items-center gap-2">
                                                            <RadioGroupItem value="cash" id="cash" />
                                                            <Label htmlFor="cash">Tiền mặt</Label>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <RadioGroupItem value="vnpay" id="vnpay" />
                                                            <Label htmlFor="vnpay">VNPay</Label>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <RadioGroupItem value="momo" id="momo" />
                                                            <Label htmlFor="momo">MoMo</Label>
                                                        </div>
                                                    </RadioGroup>

                                                    {/* QR code */}
                                                    {paymentMethod === 'vnpay' && (
                                                        <div className="mt-4 flex flex-col items-center">
                                                            <img src="/image/vnpay-qr.png" alt="QR VNPay" className="w-48 h-48 object-contain" />
                                                            <Button
                                                                onClick={() => toast({ title: 'Quét mã thành công!', description: 'Bạn đã quét QR VNPay.' })}
                                                                className="mt-2 w-48"
                                                            >
                                                                Tôi đã quét QR
                                                            </Button>
                                                        </div>
                                                    )}
                                                    {paymentMethod === 'momo' && (
                                                        <div className="mt-4 flex flex-col items-center">
                                                            <img src="/image/momo-qr.png" alt="QR MoMo" className="w-48 h-48 object-contain" />
                                                            <Button
                                                                onClick={() => toast({ title: 'Quét mã thành công!', description: 'Bạn đã quét QR MoMo.' })}
                                                                className="mt-2 w-48"
                                                            >
                                                                Tôi đã quét QR
                                                            </Button>
                                                        </div>
                                                    )}

                                                    <div className="border-t mt-4 pt-2 flex justify-between items-center">
                                                        <span className="font-bold text-gray-700">Tổng cộng:</span>
                                                        <span className="font-bold text-green-600 text-xl">
                              {selectedBike ? (selectedBike.price * hours).toLocaleString() : 0}đ
                            </span>
                                                    </div>
                                                </div>

                                                {/* Nút xác nhận */}
                                                <Button
                                                    onClick={handleConfirmRent}
                                                    className="w-full"
                                                    size="lg"
                                                >
                                                    Xác Nhận Thuê
                                                </Button>
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BikesPage;
