// MarketplaceScreen.tsx
import { ChevronDown, Search } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator, Dimensions, Image, ScrollView,
  Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const BASE_URL = 'http://localhost:5000';

interface ProduceItem { id: string|number; name: string; description: string; image: string; }

export default function MarketplaceScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredProduce, setFeaturedProduce] = useState<ProduceItem[]>([]);
  const [nearbyListings, setNearbyListings] = useState<ProduceItem[]>([]);
  const [filters, setFilters] = useState<{categories: string[], locations: string[], prices: string[]}>({categories:[], locations:[], prices:[]});
  const [showDropdown, setShowDropdown] = useState<string|null>(null);
  const [searchResults, setSearchResults] = useState<ProduceItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch marketplace & filters
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [marketRes, filterRes] = await Promise.all([
          fetch(`${BASE_URL}/api/marketplace`),
          fetch(`${BASE_URL}/api/marketplace/filters`),
        ]);
        const marketData = await marketRes.json();
        const filterData = await filterRes.json();
        setFeaturedProduce(marketData.featuredProduce || []);
        setNearbyListings(marketData.nearbyListings || []);
        setFilters(filterData || {categories:[], locations:[], prices:[]});
      } catch(err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  // Live search
  useEffect(() => {
    if(!searchQuery.trim()){ setSearchResults([]); return; }
    const timeout = setTimeout(async () => {
      try{
        const res = await fetch(`${BASE_URL}/api/marketplace/search?q=${searchQuery}`);
        const data = await res.json();
        setSearchResults(data.results || []);
      }catch(err){ console.error(err); }
    }, 400);
    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const FilterButton = ({ label, options }: { label: string; options: string[] }) => (
    <View style={{marginRight:8, position:'relative'}}>
      <TouchableOpacity onPress={() => setShowDropdown(showDropdown===label?null:label)}
        style={{flexDirection:'row', alignItems:'center', paddingHorizontal:16, paddingVertical:8, borderRadius:12, backgroundColor:'#F3F4F6'}}>
        <Text style={{color:'#1F2937', fontWeight:'500', marginRight:4}}>{label}</Text>
        <ChevronDown size={16} color="#1F2937"/>
      </TouchableOpacity>
      {showDropdown===label && options.length>0 && (
        <View style={{backgroundColor:'white', borderRadius:12, marginTop:4, elevation:5, shadowColor:'#000', shadowOpacity:0.15, shadowRadius:4, zIndex:999}}>
          {options.map((opt,i)=>(
            <TouchableOpacity key={i} onPress={()=>{setSearchQuery(opt); setShowDropdown(null)}} style={{paddingVertical:6, paddingHorizontal:12}}>
              <Text style={{color:'#1F2937'}}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  if(loading) return (
    <SafeAreaView style={{flex:1,backgroundColor:'white'}}>
      <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
        <ActivityIndicator size="large" color="#22C55E"/>
        <Text style={{marginTop:10, color:'#6B7280'}}>Loading marketplace...</Text>
      </View>
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={{flex:1, backgroundColor:'white'}}>
      <TouchableWithoutFeedback onPress={()=>setShowDropdown(null)}>
        <View style={{flex:1}}>
          <View style={{paddingTop:20, paddingHorizontal:16, backgroundColor:'white'}}>
            <View style={{alignItems:'center'}}>
              <Text style={{fontSize:20, fontWeight:'600', color:'#1F2937', marginBottom:16}}>Marketplace</Text>
            </View>

            {/* Search */}
            <View style={{flexDirection:'row', alignItems:'center', backgroundColor:'#F3F4F6', borderRadius:25, paddingHorizontal:16, paddingVertical:8, marginBottom:16}}>
              <Search size={20} color="#6B7280"/>
              <TextInput
                style={{flex:1, marginLeft:8, fontSize:16, color:'#1F2937'}}
                placeholder="Search for produce" placeholderTextColor="#6B7280"
                value={searchQuery} onChangeText={setSearchQuery}
              />
            </View>

            {/* Filters */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{flexDirection:'row', marginBottom:16}}>
              <FilterButton label="Category" options={filters.categories}/>
              <FilterButton label="Location" options={filters.locations}/>
              <FilterButton label="Price" options={filters.prices}/>
            </ScrollView>
          </View>

          <ScrollView style={{flex:1}} showsVerticalScrollIndicator={false}>
            {searchQuery.length>0 ? (
              <View style={{paddingHorizontal:16, paddingBottom:35}}>
                <Text style={{fontSize:18, fontWeight:'600', color:'#1F2937', marginBottom:16}}>Search Results</Text>
                {searchResults.length>0 ? searchResults.map(item=>(
                  <TouchableOpacity key={item.id} style={{flexDirection:'row', alignItems:'center', marginBottom:16, backgroundColor:'white', borderRadius:12, overflow:'hidden', shadowColor:'#000', shadowOffset:{width:0,height:1}, shadowOpacity:0.1, shadowRadius:2, elevation:2}}>
                    <Image source={{uri:item.image}} style={{width:80, height:80, borderRadius:12}}/>
                    <View style={{flex:1, marginLeft:12}}>
                      <Text style={{color:'#1F2937', fontWeight:'500', fontSize:16}}>{item.name}</Text>
                      <Text style={{color:'#6B7280'}}>{item.description}</Text>
                    </View>
                  </TouchableOpacity>
                )) : <Text style={{color:'#6B7280'}}>No search results found.</Text>}
              </View>
            ) : (
              <>
                {/* Featured */}
                <View style={{paddingHorizontal:16, paddingVertical:16}}>
                  <Text style={{fontSize:18, fontWeight:'600', color:'#1F2937', marginBottom:16}}>Featured Produce</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{maxHeight:192}}>
                    {featuredProduce.map(item=>(
                      <TouchableOpacity key={item.id} style={{marginRight:16, borderRadius:16, overflow:'hidden', width:width*0.4}}>
                        <Image source={{uri:item.image}} style={{width:width*0.4, height:140, borderRadius:16}}/>
                        <View style={{marginTop:8, marginLeft:8}}>
                          <Text style={{color:'#1F2937', fontWeight:'500'}}>{item.name}</Text>
                          <Text style={{color:'#6B7280', fontSize:14}}>{item.description}</Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>

                {/* Nearby */}
                <View style={{paddingHorizontal:16, paddingBottom:35}}>
                  <Text style={{fontSize:18, fontWeight:'600', color:'#1F2937', marginBottom:16}}>Nearby Listings</Text>
                  {nearbyListings.map(item=>(
                    <TouchableOpacity key={item.id} style={{flexDirection:'row', alignItems:'center', marginBottom:16, backgroundColor:'white', borderRadius:12, overflow:'hidden', shadowColor:'#000', shadowOffset:{width:0,height:1}, shadowOpacity:0.1, shadowRadius:2, elevation:2}}>
                      <Image source={{uri:item.image}} style={{width:80, height:80, borderRadius:12}}/>
                      <View style={{flex:1, marginLeft:12}}>
                        <Text style={{color:'#1F2937', fontWeight:'500', fontSize:16}}>{item.name}</Text>
                        <Text style={{color:'#6B7280'}}>{item.description}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
