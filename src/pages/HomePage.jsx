import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bike, Clock, Shield, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HomePage = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Trang Chủ - Cho Thuê Xe Đạp</title>
        <meta name="description" content="Khám phá dịch vụ cho thuê xe đạp chất lượng cao với đa dạng loại xe và giá cả phải chăng." />
      </Helmet>

      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Bike className="w-8 h-8 text-green-600" />
              <span className="text-xl font-bold text-gray-900">BikeRental</span>
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <>
                  <Link to="/bikes">
                    <Button variant="ghost">Danh Sách Xe</Button>
                  </Link>
                  <Link to="/my-rentals">
                    <Button variant="ghost">Xe Của Tôi</Button>
                  </Link>
                  <Button onClick={onLogout} variant="outline">Đăng Xuất</Button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="ghost">Đăng Nhập</Button>
                  </Link>
                  <Link to="/register">
                    <Button>Đăng Ký</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Thuê Xe Đạp
                <span className="text-green-600"> Dễ Dàng</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Khám phá thành phố với dịch vụ cho thuê xe đạp chất lượng cao. 
                Đa dạng loại xe, giá cả phải chăng, thủ tục đơn giản.
              </p>
              <div className="flex gap-4">
                <Link to={user ? "/bikes" : "/register"}>
                  <Button size="lg" className="gap-2">
                    Bắt Đầu Ngay <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img alt="Người đạp xe đạp trong công viên" className="rounded-2xl shadow-2xl w-full" src="https://images.unsplash.com/photo-1661040560765-4310ce1ca10e" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tại Sao Chọn Chúng Tôi?</h2>
            <p className="text-xl text-gray-600">Dịch vụ tốt nhất cho trải nghiệm của bạn</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Bike,
                title: 'Xe Đạp Chất Lượng',
                description: 'Đa dạng loại xe từ xe đạp thể thao đến xe đạp địa hình'
              },
              {
                icon: Clock,
                title: 'Thuê Linh Hoạt',
                description: 'Thuê theo giờ, theo ngày hoặc theo tuần với giá ưu đãi'
              },
              {
                icon: Shield,
                title: 'An Toàn & Bảo Hiểm',
                description: 'Tất cả xe đều được bảo dưỡng định kỳ và có bảo hiểm'
              },
              {
                icon: MapPin,
                title: 'Giao Xe Tận Nơi',
                description: 'Dịch vụ giao và nhận xe tại địa điểm bạn chọn'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-xl hover:shadow-lg transition-shadow"
              >
                <feature.icon className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Xe Đạp Phổ Biến</h2>
            <p className="text-xl text-gray-600">Những mẫu xe được yêu thích nhất</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
             // { name: 'Xe Đạp Thể Thao', price: '50.000đ/giờ', image: 'Sleek modern road bike' },
             // { name: 'Xe Đạp Địa Hình', price: '70.000đ/giờ', image: 'Rugged mountain bike on a trail' },
             // { name: 'Xe Đạp Điện', price: '100.000đ/giờ', image: 'Futuristic electric bicycle in a city' }
            ].map((bike, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img alt={bike.name} className="w-full h-64 object-cover" src="https://images.unsplash.com/photo-1674755413926-b9b5dd7b2be3" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{bike.name}</h3>
                  <p className="text-2xl font-bold text-green-600">{bike.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Bike className="w-8 h-8" />
            <span className="text-2xl font-bold">BikeRental</span>
          </div>
          <p className="text-gray-400 mb-4">Dịch vụ cho thuê xe đạp uy tín và chất lượng</p>
          <div className="flex justify-center gap-8 text-sm text-gray-400">
            <Link to="/admin-login" className="hover:text-white transition-colors">
              Quản Lý
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;