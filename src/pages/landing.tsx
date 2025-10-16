import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Leaf, RefreshCw, ShoppingBag, Video, TrendingUp, Mail, Phone, MapPin, Send } from "lucide-react";
import { Link } from "wouter";
import { LandingNavbar } from "@/components/landing-navbar";
import { Footer } from "@/components/footer";
import ReactPlayer from "react-player";
import heroImage from "@assets/generated_images/Hero_background_recycling_community_4e22d4cf.png";
import marketImage from "@assets/generated_images/EcoMarket_recyclable_materials_showcase_0aa5468f.png";
import craftsImage from "@assets/generated_images/EcoCrafts_upcycled_products_showcase_bb7c8df9.png";
import reelsImage from "@assets/generated_images/EcoReels_video_creation_scene_c7c68237.png";

export default function Landing() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }
  };

  const fadeInScale = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const slideInLeft = {
    initial: { opacity: 0, x: -100 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const slideInRight = {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen">
      <LandingNavbar />
      
      {/* Hero Section */}
      <section id="hero" className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
        {/* Background with overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Community recycling"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background"></div>
        </div>

        {/* Animated floating elements */}
        <motion.div
          className="absolute top-32 right-20 text-primary hidden lg:block"
          animate={{
            y: [0, -30, 0],
            rotate: [0, 15, -15, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Leaf className="h-20 w-20 opacity-20 drop-shadow-2xl" />
        </motion.div>

        <motion.div
          className="absolute bottom-32 left-32 text-primary hidden lg:block"
          animate={{
            y: [0, 25, 0],
            rotate: [0, -360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <RefreshCw className="h-16 w-16 opacity-20 drop-shadow-2xl" />
        </motion.div>

        <motion.div
          className="absolute top-1/2 left-20 text-primary/30 hidden lg:block"
          animate={{
            y: [0, -20, 20, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.3, 0.9, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <ShoppingBag className="h-12 w-12 opacity-15" />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          className="relative z-10 max-w-6xl mx-auto px-4 text-center pt-16"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <Leaf className="h-20 w-20 text-primary mx-auto mb-4 drop-shadow-lg" />
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight drop-shadow-lg"
          >
            ابدأ رحلتك مع<br />
            <span className="text-primary">إعادة التدوير</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-white/90 mb-12 leading-relaxed max-w-3xl mx-auto"
          >
            منصة شاملة تجمع بين بيع المواد القابلة لإعادة التدوير،
            شراء المنتجات المُعاد تدويرها، ومشاركة المحتوى البيئي الملهم
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Link href="/ecomarket">
              <Button
                size="lg"
                className="rounded-full px-10 py-7 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl"
              >
                ابدأ الآن - ادخل السوق
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>

          {/* Video Section */}
          <motion.div
            variants={fadeInUp}
            className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl bg-black/50 backdrop-blur-sm p-2"
          >
            <div className="aspect-video rounded-xl overflow-hidden">
              <ReactPlayer
                url="https://www.youtube.com/watch?v=d5O_dMSsmpI"
                width="100%"
                height="100%"
                controls={true}
                light={true}
                playing={false}
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-background scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              من نحن
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              <span className="text-primary font-semibold">EcoReNew</span> هي منصة شاملة تجمع بين بيع المواد القابلة لإعادة التدوير، 
              شراء المنتجات المُعاد تدويرها، ومشاركة المحتوى البيئي الملهم. 
              نهدف إلى بناء مجتمع واعٍ يساهم في حماية كوكبنا.
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: TrendingUp, title: "هدفنا", text: "تحويل النفايات إلى موارد قيمة وخلق فرص اقتصادية مستدامة" },
              { icon: Leaf, title: "رؤيتنا", text: "مستقبل أخضر ومستدام للجميع بدون نفايات" },
              { icon: RefreshCw, title: "إنجازاتنا", text: "2500+ منتج أُعيد تدويره و50 طن نفايات تم تحويلها" }
            ].map((item, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                whileHover={{ 
                  scale: 1.05, 
                  rotate: index % 2 === 0 ? 2 : -2,
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                <Card className="p-8 text-center transition-all h-full border-2 hover:border-primary hover:shadow-2xl hover:shadow-primary/20">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <item.icon className="h-14 w-14 text-primary mx-auto mb-4" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services - How It Works */}
      <section id="services" className="py-24 bg-muted/30 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              كيف تعمل المنصة؟
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              ثلاث خطوات بسيطة للمساهمة في حماية البيئة وكسب النقاط
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            {[
              { 
                step: "1", 
                title: "جمّع المواد", 
                text: "اجمع المواد القابلة لإعادة التدوير من منزلك أو عملك (بلاستيك، معادن، ورق، زجاج)",
                icon: ShoppingBag
              },
              { 
                step: "2", 
                title: "اعرضها في السوق", 
                text: "أضف إعلانك في EcoMarket واحصل على +15 نقطة بيئية لكل منتج تضيفه",
                icon: TrendingUp
              },
              { 
                step: "3", 
                title: "شاهد التحول", 
                text: "تابع المنتجات الجديدة المصنوعة من مواد معاد تدويرها في EcoCrafts",
                icon: RefreshCw
              }
            ].map((item, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                whileHover={{ 
                  y: -10,
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                <div className="relative group">
                  <motion.div 
                    className="text-8xl font-bold text-primary/10 absolute -top-4 -right-4 select-none"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  >
                    {item.step}
                  </motion.div>
                  <Card className="p-8 relative transition-all h-full hover:shadow-2xl hover:shadow-primary/20 hover:border-primary">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <item.icon className="h-12 w-12 text-primary mb-4" />
                    </motion.div>
                    <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                  </Card>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Sections Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 mt-20"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              استكشف أقسامنا الثلاثة
            </h3>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "EcoMarket",
                subtitle: "سوق المواد القابلة لإعادة التدوير",
                description: "بيع وشراء المواد الخام القابلة لإعادة التدوير",
                icon: ShoppingBag,
                image: marketImage,
                link: "/ecomarket",
              },
              {
                title: "EcoCrafts",
                subtitle: "منتجات مُعاد تدويرها فريدة",
                description: "اكتشف منتجات إبداعية مصنوعة من مواد معاد تدويرها",
                icon: RefreshCw,
                image: craftsImage,
                link: "/ecocrafts",
              },
              {
                title: "EcoReels",
                subtitle: "فيديوهات ملهمة عن إعادة التدوير",
                description: "شارك وشاهد فيديوهات قصيرة توعوية وملهمة",
                icon: Video,
                image: reelsImage,
                link: "/ecoreels",
              }
            ].map((section, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                whileHover={{ 
                  y: -15,
                  transition: { type: "spring", stiffness: 400, damping: 10 }
                }}
              >
                <Link href={section.link}>
                  <Card className="overflow-hidden cursor-pointer transition-all group h-full hover:shadow-2xl hover:shadow-primary/30 border-2 hover:border-primary">
                    <div className="relative h-64 overflow-hidden">
                      <motion.img
                        src={section.image}
                        alt={section.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.15, rotate: 2 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent group-hover:from-black/95 transition-all"></div>
                      <motion.div 
                        className="absolute bottom-0 right-0 left-0 p-6"
                        initial={{ y: 0 }}
                        whileHover={{ y: -5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <motion.div
                            whileHover={{ rotate: 360, scale: 1.2 }}
                            transition={{ duration: 0.5 }}
                          >
                            <section.icon className="h-8 w-8 text-white" />
                          </motion.div>
                          <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{section.title}</h3>
                        </div>
                        <p className="text-white/90 text-sm mb-1 group-hover:text-white transition-colors">{section.subtitle}</p>
                        <p className="text-white/70 text-xs group-hover:text-white/80 transition-colors">{section.description}</p>
                      </motion.div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            {[
              { number: "2,500+", label: "منتج أُعيد تدويره" },
              { number: "1,200+", label: "مستخدم نشط" },
              { number: "50 طن", label: "نفايات تم تدويرها" }
            ].map((stat, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                whileHover={{ 
                  scale: 1.1,
                  y: -10,
                  transition: { type: "spring", stiffness: 400 }
                }}
              >
                <motion.div 
                  className="text-5xl md:text-6xl font-bold mb-2"
                  animate={{
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-lg text-primary-foreground/80">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              تواصل معنا
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              لديك سؤال أو اقتراح؟ نحن هنا لمساعدتك
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Card className="p-8 hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-semibold mb-6">أرسل لنا رسالة</h3>
                <form className="space-y-4">
                  <div>
                    <Input placeholder="الاسم" className="text-right" />
                  </div>
                  <div>
                    <Input type="email" placeholder="البريد الإلكتروني" className="text-right" />
                  </div>
                  <div>
                    <Textarea placeholder="رسالتك" rows={5} className="text-right" />
                  </div>
                  <Button className="w-full gap-2">
                    <Send className="h-4 w-4" />
                    إرسال الرسالة
                  </Button>
                </form>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-6"
            >
              <motion.div
                whileHover={{ scale: 1.03, x: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="p-6 transition-all hover:shadow-xl hover:border-primary">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 text-right">
                      <h4 className="font-semibold mb-2">البريد الإلكتروني</h4>
                      <p className="text-muted-foreground">info@ecorenew.com</p>
                      <p className="text-muted-foreground">support@ecorenew.com</p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03, x: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="p-6 transition-all hover:shadow-xl hover:border-primary">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 text-right">
                      <h4 className="font-semibold mb-2">الهاتف</h4>
                      <p className="text-muted-foreground" dir="ltr">+966 50 123 4567</p>
                      <p className="text-muted-foreground" dir="ltr">+966 55 987 6543</p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03, x: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="p-6 transition-all hover:shadow-xl hover:border-primary">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 text-right">
                      <h4 className="font-semibold mb-2">العنوان</h4>
                      <p className="text-muted-foreground">الرياض، المملكة العربية السعودية</p>
                      <p className="text-muted-foreground">حي النرجس، طريق الملك فهد</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
