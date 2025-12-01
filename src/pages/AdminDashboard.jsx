import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Bike, Users, Calendar, DollarSign, Plus, Edit, Trash2, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';

const AdminDashboard = ({ admin, onLogout }) => {
  const [bikes, setBikes] = useState([]);
  const [rentals, setRentals] = useState([]);
  const [users, setUsers] = useState([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newBike, setNewBike] = useState({ name: '', type: '', price: '', image: '' });
  const { toast } = useToast();

  useEffect(() => {
    const storedBikes = JSON.parse(localStorage.getItem('bikes') || '[]');
    const storedRentals = JSON.parse(localStorage.getItem('rentals') || '[]');
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    setBikes(storedBikes);
    setRentals(storedRentals);
    setUsers(storedUsers);
  }, []);

  const handleAddBike = () => {
    const bike = {
      id: Date.now(),
      ...newBike,
      available: true
    };
    const updatedBikes = [...bikes, bike];
    setBikes(updatedBikes);
    localStorage.setItem('bikes', JSON.stringify(updatedBikes));
    setNewBike({ name: '', type: '', price: '', image: '' });
    setIsAddDialogOpen(false);
    toast({
      title: "Thêm xe thành công!",
      description: `${bike.name} đã được thêm vào hệ thống`,
    });
  };

  const handleDeleteBike = (id) => {
    const updatedBikes = bikes.filter(b => b.id !== id);
    setBikes(updatedBikes);
    localStorage.setItem('bikes', JSON.stringify(updatedBikes));
    toast({
      title: "Xóa xe thành công!",
    });
  };

  const getUserForRental = (email) => {
    return users.find(u => u.email === email);
  }

  const stats = [
    { icon: Bike, label: 'Tổng xe', value: bikes.length, color: 'bg-blue-500' },
    { icon: Users, label: 'Khách hàng', value: users.length, color: 'bg-green-500' },
    { icon: Calendar, label: 'Đơn thuê', value: rentals.length, color: 'bg-purple-500' },
    { icon: DollarSign, label: 'Doanh thu', value: rentals.reduce((sum, r) => sum + (r.total || 0), 0).toLocaleString() + 'đ', color: 'bg-orange-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Quản Lý - Cho Thuê Xe Đạp</title>
        <meta name="description" content="Trang quản lý hệ thống cho thuê xe đạp" />
      </Helmet>

      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">Quản Lý Hệ Thống</h1>
            <Button onClick={onLogout} variant="outline">Đăng Xuất</Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <Tabs defaultValue="rentals">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="rentals">Khách hàng thuê xe</TabsTrigger>
                <TabsTrigger value="bikes">Quản lý xe</TabsTrigger>
            </TabsList>
            <TabsContent value="bikes">
                <div className="bg-white rounded-xl shadow-sm p-6 mt-4">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Quản Lý Xe Đạp</h2>
                    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                      <DialogTrigger asChild>
                        <Button className="gap-2">
                          <Plus className="w-5 h-5" /> Thêm Xe Mới
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Thêm Xe Đạp Mới</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Tên xe</Label>
                            <Input
                              value={newBike.name}
                              onChange={(e) => setNewBike({...newBike, name: e.target.value})}
                              placeholder="Xe đạp thể thao"
                            />
                          </div>
                          <div>
                            <Label>Loại xe</Label>
                            <Input
                              value={newBike.type}
                              onChange={(e) => setNewBike({...newBike, type: e.target.value})}
                              placeholder="Thể thao, Địa hình, Điện..."
                            />
                          </div>
                          <div>
                            <Label>Giá thuê (đ/giờ)</Label>
                            <Input
                              type="number"
                              value={newBike.price}
                              onChange={(e) => setNewBike({...newBike, price: e.target.value})}
                              placeholder="50000"
                            />
                          </div>
                          <div>
                            <Label>Mô tả hình ảnh</Label>
                            <Input
                              value={newBike.image}
                              onChange={(e) => setNewBike({...newBike, image: e.target.value})}
                              placeholder="Modern bicycle with blue frame"
                            />
                          </div>
                          <Button onClick={handleAddBike} className="w-full">Thêm Xe</Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
        
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bikes.map((bike) => (
                      <motion.div
                        key={bike.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                      >
                        <img alt={bike.name} className="w-full h-48 object-cover" src="https://images.unsplash.com/photo-1575036612675-b055f5ccea7f" />
                        <div className="p-4">
                          <h3 className="font-semibold text-lg text-gray-900">{bike.name}</h3>
                          <p className="text-gray-600 text-sm">{bike.type}</p>
                          <p className="text-green-600 font-bold mt-2">{parseInt(bike.price).toLocaleString()}đ/giờ</p>
                          <div className="flex gap-2 mt-4">
                            <Button variant="outline" size="sm" className="flex-1">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              className="flex-1"
                              onClick={() => handleDeleteBike(bike.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
            </TabsContent>
            <TabsContent value="rentals">
                 <div className="bg-white rounded-xl shadow-sm p-6 mt-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Khách Hàng Đang Thuê Xe</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="border-b">
                                <tr>
                                    <th className="p-4">Khách hàng</th>
                                    <th className="p-4">Xe đã thuê</th>
                                    <th className="p-4">Giao nhận</th>
                                    <th className="p-4">Tổng tiền</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rentals.filter(r => r.status === 'active').map(rental => {
                                    const user = getUserForRental(rental.userEmail);
                                    return (
                                        <tr key={rental.id} className="border-b hover:bg-gray-50">
                                            <td className="p-4">
                                                <div className="font-semibold">{user?.name}</div>
                                                <div className="text-sm text-gray-500">{user?.email}</div>
                                                <div className="text-sm text-gray-500">{user?.phone || 'Chưa có SĐT'}</div>
                                            </td>
                                            <td className="p-4">{rental.bikeName}</td>
                                            <td className="p-4">
                                                <div className="flex items-start gap-2">
                                                    <MapPin className="w-4 h-4 mt-1 text-gray-500 flex-shrink-0" />
                                                    <span>{rental.delivery?.address || 'N/A'}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 font-semibold text-green-600">{rental.total.toLocaleString()}đ</td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                    {rentals.filter(r => r.status === 'active').length === 0 && (
                        <p className="text-center text-gray-500 py-8">Hiện không có khách hàng nào đang thuê xe.</p>
                    )}
                </div>
            </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;