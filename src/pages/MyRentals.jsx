import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bike, Calendar, Clock, DollarSign, CheckCircle, User, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';

const MyRentals = ({ user, onLogout }) => {
  const [rentals, setRentals] = useState([]);
  const { toast } = useToast();

  useEffect(() => {
    const allRentals = JSON.parse(localStorage.getItem('rentals') || '[]');
    const userRentals = allRentals.filter(r => r.userEmail === user.email);
    setRentals(userRentals);
  }, [user]);

  const handleReturn = (rentalId) => {
    const allRentals = JSON.parse(localStorage.getItem('rentals') || '[]');
    const updatedRentals = allRentals.map(r =>
      r.id === rentalId ? { ...r, status: 'completed' } : r
    );
    localStorage.setItem('rentals', JSON.stringify(updatedRentals));
    setRentals(updatedRentals.filter(r => r.userEmail === user.email));
    
    toast({
      title: "Trả xe thành công!",
      description: "Cảm ơn bạn đã sử dụng dịch vụ",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Xe Của Tôi - Cho Thuê Xe Đạp</title>
        <meta name="description" content="Quản lý các xe đạp bạn đã thuê" />
      </Helmet>

      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <Bike className="w-8 h-8 text-green-600" />
              <span className="text-xl font-bold text-gray-900">BikeRental</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link to="/bikes">
                <Button variant="ghost">Danh Sách Xe</Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2">
                    <User className="w-5 h-5" />
                    {user.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem asChild>
                    <Link to="/profile">Hồ sơ</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout} className="text-red-500">
                    Đăng xuất
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Xe Của Tôi</h1>
          <p className="text-gray-600">Quản lý các xe đạp bạn đã thuê</p>
        </motion.div>

        {rentals.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Bike className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Chưa có xe nào</h2>
            <p className="text-gray-600 mb-6">Bạn chưa thuê xe nào. Hãy bắt đầu thuê xe ngay!</p>
            <Link to="/bikes">
              <Button size="lg">Xem Danh Sách Xe</Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {rentals.map((rental, index) => (
              <motion.div
                key={rental.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{rental.bikeName}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    rental.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {rental.status === 'active' ? 'Đang thuê' : 'Đã trả'}
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar className="w-5 h-5" />
                    <span>{new Date(rental.date).toLocaleDateString('vi-VN')}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock className="w-5 h-5" />
                    <span>{rental.hours} giờ</span>
                  </div>
                   {rental.delivery && (
                    <div className="flex items-start gap-3 text-gray-600">
                        <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                        <span>
                            {rental.delivery.option === 'pickup' 
                                ? 'Nhận tại bãi' 
                                : `Giao đến: ${rental.delivery.address}`
                            }
                        </span>
                    </div>
                   )}
                  <div className="flex items-center gap-3 text-gray-600">
                    <DollarSign className="w-5 h-5" />
                    <span className="font-semibold text-green-600">{rental.total.toLocaleString()}đ</span>
                  </div>
                </div>

                {rental.status === 'active' && (
                  <Button
                    onClick={() => handleReturn(rental.id)}
                    className="w-full gap-2"
                    variant="outline"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Trả Xe
                  </Button>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRentals;