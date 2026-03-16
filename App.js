import React, { useState, createContext, useContext } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, TextInput, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const StoreContext = createContext();
const Tab = createBottomTabNavigator();

const STORE_PRODUCTS = [
  { id: '1', name: 'Premium Sneakers', price: 120 },
  { id: '2', name: 'Wireless Headphones', price: 99 },
  { id: '3', name: 'Smart Watch', price: 199 },
  { id: '4', name: 'Cotton T-Shirt', price: 25 },
];

const ProductsScreen = () => {
  const { addToCart, addToWishlist, cart, wishlist } = useContext(StoreContext);
  const renderItem = ({ item }) => {
    const inCart = cart.find(i => i.id === item.id);
    const inWishlist = wishlist.find(i => i.id === item.id);
    return (
      <View style={styles.productCard}>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productPrice}>${item.price}</Text>
        </View>
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.btnOutline, inWishlist && { opacity: 0.5 }]} onPress={() => addToWishlist(item)} disabled={!!inWishlist}>
            <Text style={styles.btnOutlineText}>{inWishlist ? 'Wishlisted' : 'Wishlist'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btnPrimary, inCart && { opacity: 0.5 }]} onPress={() => addToCart(item)} disabled={!!inCart}>
            <Text style={styles.btnPrimaryText}>{inCart ? 'In Cart' : 'Add to Cart'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <FlatList data={STORE_PRODUCTS} renderItem={renderItem} keyExtractor={i => i.id} />
    </View>
  );
};

const CartScreen = () => {
  const { cart, checkout, updateCartQty, removeFromCart, moveToWishlist } = useContext(StoreContext);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(i, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: 'bold' }}>{item.name}</Text>
              <Text style={{ color: '#888' }}>${item.price} x {item.qty}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => updateCartQty(item.id, item.qty - 1)} disabled={item.qty <= 1} style={styles.qtyBtn}><Text>-</Text></TouchableOpacity>
              <Text style={{ marginHorizontal: 8 }}>{item.qty}</Text>
              <TouchableOpacity onPress={() => updateCartQty(item.id, item.qty + 1)} style={styles.qtyBtn}><Text>+</Text></TouchableOpacity>
            </View>
            <TouchableOpacity style={[styles.btnOutline, { marginLeft: 10 }]} onPress={() => moveToWishlist(item)}>
              <Text style={styles.btnOutlineText}>Move to Wishlist</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btnOutline, { marginLeft: 10, borderColor: '#FF3B30' }]} onPress={() => removeFromCart(item.id)}>
              <Text style={[styles.btnOutlineText, { color: '#FF3B30' }]}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Cart is empty</Text>}
      />
      <View style={styles.totalRow}>
        <Text style={styles.totalText}>Total: ${total}</Text>
        <TouchableOpacity style={[styles.btnPrimary, { opacity: cart.length ? 1 : 0.5 }]} disabled={!cart.length} onPress={checkout}>
          <Text style={styles.btnPrimaryText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const WishlistScreen = () => {
  const { wishlist, addToCart, removeFromWishlist, updateWishlistQty, moveToCart } = useContext(StoreContext);
  return (
    <View style={styles.container}>
      <FlatList
        data={wishlist}
        keyExtractor={(i, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: 'bold' }}>{item.name}</Text>
              <Text style={{ color: '#888' }}>${item.price} x {item.qty}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => updateWishlistQty(item.id, item.qty - 1)} disabled={item.qty <= 1} style={styles.qtyBtn}><Text>-</Text></TouchableOpacity>
              <Text style={{ marginHorizontal: 8 }}>{item.qty}</Text>
              <TouchableOpacity onPress={() => updateWishlistQty(item.id, item.qty + 1)} style={styles.qtyBtn}><Text>+</Text></TouchableOpacity>
            </View>
            <TouchableOpacity style={[styles.btnPrimary, { marginLeft: 10 }]} onPress={() => moveToCart(item)}>
              <Text style={styles.btnPrimaryText}>Move to Cart</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btnOutline, { marginLeft: 10, borderColor: '#FF3B30' }]} onPress={() => removeFromWishlist(item.id)}>
              <Text style={[styles.btnOutlineText, { color: '#FF3B30' }]}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Wishlist is empty</Text>}
      />
    </View>
  );
};

const ProfileScreen = () => {
  const { userProfile, updateProfile } = useContext(StoreContext);
  const [isEditing, setIsEditing] = useState(false);
  const [tempProfile, setTempProfile] = useState(userProfile);

  const handleSave = () => {
    updateProfile(tempProfile);
    setIsEditing(false);
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, { padding: 20 }]}>
      <View style={{ alignItems: 'center', marginBottom: 30 }}>
        <View style={styles.avatarPlaceholder} />
      </View>

      {isEditing ? (
        <View style={styles.editForm}>
          <Text style={styles.inputLabel}>Name:</Text>
          <TextInput style={styles.input} value={tempProfile.name} onChangeText={(t) => setTempProfile({ ...tempProfile, name: t })} />
          
          <Text style={styles.inputLabel}>Email:</Text>
          <TextInput style={styles.input} value={tempProfile.email} keyboardType="email-address" autoCapitalize="none" onChangeText={(t) => setTempProfile({ ...tempProfile, email: t })} />
          
          <Text style={styles.inputLabel}>Phone:</Text>
          <TextInput style={styles.input} value={tempProfile.phone} keyboardType="phone-pad" onChangeText={(t) => setTempProfile({ ...tempProfile, phone: t })} />
          
          <Text style={styles.inputLabel}>Address:</Text>
          <TextInput 
            style={[styles.input, { minHeight: 80, textAlignVertical: 'top' }]} 
            value={tempProfile.address} 
            multiline 
            onChangeText={(t) => setTempProfile({ ...tempProfile, address: t })} 
          />

          <View style={[styles.actionRow, { marginTop: 20 }]}>
            <TouchableOpacity style={styles.btnOutline} onPress={() => { setTempProfile(userProfile); setIsEditing(false); }}>
              <Text style={styles.btnOutlineText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnPrimary} onPress={handleSave}>
              <Text style={styles.btnPrimaryText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.profileView}>
          <Text style={styles.profileName}>{userProfile.name || 'Set your name'}</Text>
          <Text style={styles.profileEmail}>{userProfile.email || 'Set your email'}</Text>

          <View style={styles.profileDetailsBox}>
            <Text style={styles.detailLabel}>Phone:</Text>
            <Text style={styles.detailText}>{userProfile.phone || 'Not provided'}</Text>
            
            <Text style={[styles.detailLabel, { marginTop: 15 }]}>Address:</Text>
            <Text style={styles.detailText}>{userProfile.address || 'Not provided'}</Text>
          </View>

          <TouchableOpacity style={[styles.btnPrimary, { marginTop: 30, width: '100%' }]} onPress={() => setIsEditing(true)}>
            <Text style={styles.btnPrimaryText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

export default function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '',
    address: ''
  });

  // Cart logic
  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(i => i.id === product.id);
      if (found) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    // Remove from wishlist if present
    setWishlist(prev => prev.filter(i => i.id !== product.id));
  };
  const updateCartQty = (id, qty) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i));
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const moveToWishlist = (item) => {
    removeFromCart(item.id);
    addToWishlist(item, item.qty);
  };

  // Wishlist logic
  const addToWishlist = (product, qty = 1) => {
    setWishlist(prev => {
      const found = prev.find(i => i.id === product.id);
      if (found) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { ...product, qty }];
    });
    // Remove from cart if present
    setCart(prev => prev.filter(i => i.id !== product.id));
  };
  const updateWishlistQty = (id, qty) => {
    setWishlist(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i));
  };
  const removeFromWishlist = (id) => setWishlist(prev => prev.filter(i => i.id !== id));
  const moveToCart = (item) => {
    removeFromWishlist(item.id);
    addToCart(item);
  };

  const checkout = () => { alert('Checked out successfully!'); setCart([]); };
  const updateProfile = (newProfile) => setUserProfile(newProfile);

  return (
    <StoreContext.Provider value={{
      cart, wishlist, addToCart, addToWishlist, checkout, userProfile, updateProfile,
      updateCartQty, removeFromCart, moveToWishlist,
      updateWishlistQty, removeFromWishlist, moveToCart
    }}>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#007AFF' }}>
          <Tab.Screen name='Products' component={ProductsScreen} />
          <Tab.Screen name='Cart' component={CartScreen} options={{ tabBarBadge: cart.length > 0 ? cart.length : null }} />
          <Tab.Screen name='Wishlist' component={WishlistScreen} />
          <Tab.Screen name='Profile' component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </StoreContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  productCard: { backgroundColor: '#fff', margin: 10, padding: 15, borderRadius: 8, elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 3 },
  productInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  productName: { fontSize: 16, fontWeight: 'bold' },
  productPrice: { fontSize: 16, color: '#28a745', fontWeight: 'bold' },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between' },
  btnOutline: { borderWidth: 1, borderColor: '#007AFF', padding: 12, borderRadius: 5, flex: 1, marginRight: 5, alignItems: 'center' },
  btnOutlineText: { color: '#007AFF', fontWeight: 'bold' },
  btnPrimary: { backgroundColor: '#007AFF', padding: 12, borderRadius: 5, flex: 1, marginLeft: 5, alignItems: 'center' },
  btnPrimaryText: { color: '#fff', fontWeight: 'bold' },
  listItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#eee' },
  qtyBtn: { borderWidth: 1, borderColor: '#007AFF', borderRadius: 5, paddingHorizontal: 8, paddingVertical: 2, marginHorizontal: 2 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#888', fontSize: 16 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, backgroundColor: '#fff', alignItems: 'center', borderTopWidth: 1, borderColor: '#ccc' },
  totalText: { fontSize: 18, fontWeight: 'bold' },
  avatarPlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#ccc' },
  profileView: { alignItems: 'center', width: '100%' },
  profileName: { fontSize: 24, fontWeight: 'bold' },
  profileEmail: { fontSize: 16, color: '#666', marginTop: 5 },
  profileDetailsBox: { width: '100%', backgroundColor: '#fff', padding: 20, borderRadius: 8, marginTop: 20, elevation: 1, shadowColor: '#000', shadowOpacity: 0.1 },
  detailLabel: { fontSize: 14, color: '#888', marginBottom: 4 },
  detailText: { fontSize: 16, color: '#333', fontWeight: '500' },
  editForm: { width: '100%' },
  inputLabel: { fontSize: 14, color: '#333', marginBottom: 6, fontWeight: '500', marginTop: 12 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8, fontSize: 16 },
});
