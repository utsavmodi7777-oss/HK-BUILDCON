import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MapPin, Plus, Minus, Navigation, Maximize2, Minimize2, ExternalLink, Search, Locate, Layers } from 'lucide-react';

// Google Maps API configuration
const GOOGLE_MAPS_API_KEY = 'AIzaSyBzV4Nob9j_1KfiOma4drQX9z_2KlEOIew';

// Load Google Maps API
const loadGoogleMapsAPI = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (window.google && window.google.maps) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Google Maps API'));
    document.head.appendChild(script);
  });
};

interface ProjectLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  type: 'completed' | 'ongoing' | 'upcoming';
  coordinates: { lat: number; lng: number };
  description: string;
  image: string;
  address: string;
}

const projectLocations: ProjectLocation[] = [
  {
    id: '1',
    name: 'Luxury Villa Complex',
    city: 'Ahmedabad',
    state: 'Gujarat',
    type: 'completed',
    coordinates: { lat: 23.0225, lng: 72.5714 },
    description: '15 luxury villas with modern amenities and landscaped gardens',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400',
    address: 'Satellite Road, Ahmedabad, Gujarat 380015'
  },
  {
    id: '2',
    name: 'Commercial Plaza',
    city: 'Surat',
    state: 'Gujarat',
    type: 'ongoing',
    coordinates: { lat: 21.1702, lng: 72.8311 },
    description: '5-story commercial complex with retail spaces and offices',
    image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=400',
    address: 'Ring Road, Surat, Gujarat 395002'
  },
  {
    id: '3',
    name: 'Resort Development',
    city: 'Udaipur',
    state: 'Rajasthan',
    type: 'upcoming',
    coordinates: { lat: 24.5854, lng: 73.7125 },
    description: 'Luxury resort with 50 rooms, spa facilities and lake view',
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=400',
    address: 'Lake Palace Road, Udaipur, Rajasthan 313001'
  },
  {
    id: '4',
    name: 'Residential Township',
    city: 'Vadodara',
    state: 'Gujarat',
    type: 'completed',
    coordinates: { lat: 22.3072, lng: 73.1812 },
    description: '200+ apartments with community facilities and parks',
    image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=400',
    address: 'Gotri Road, Vadodara, Gujarat 390021'
  },
  {
    id: '5',
    name: 'Hotel Construction',
    city: 'Rajkot',
    state: 'Gujarat',
    type: 'ongoing',
    coordinates: { lat: 22.3039, lng: 70.8022 },
    description: '4-star hotel with conference facilities and banquet halls',
    image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=400',
    address: 'University Road, Rajkot, Gujarat 360005'
  },
  {
    id: '6',
    name: 'Shopping Mall',
    city: 'Gandhinagar',
    state: 'Gujarat',
    type: 'completed',
    coordinates: { lat: 23.2156, lng: 72.6369 },
    description: 'Multi-level shopping complex with entertainment zone',
    image: 'https://images.pexels.com/photos/2467558/pexels-photo-2467558.jpeg?auto=compress&cs=tinysrgb&w=400',
    address: 'Sector 21, Gandhinagar, Gujarat 382021'
  }
];

export const InteractiveMap: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectLocation | null>(null);
  const [zoomLevel, setZoomLevel] = useState(6);
  const [mapCenter, setMapCenter] = useState({ lat: 23.0225, lng: 72.5714 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapStyle, setMapStyle] = useState<'roadmap' | 'satellite' | 'terrain' | 'hybrid'>('satellite');
  const [locationFilter, setLocationFilter] = useState<'all' | 'gujarat' | 'rajasthan' | 'completed' | 'ongoing' | 'upcoming'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const [googleMap, setGoogleMap] = useState<google.maps.Map | null>(null);
  const [googleMapLoaded, setGoogleMapLoaded] = useState(false);
  const [useGoogleMaps, setUseGoogleMaps] = useState(true);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapContentRef = useRef<HTMLDivElement>(null);

  // Initialize Google Maps
  useEffect(() => {
    const initializeGoogleMaps = async () => {
      if (!useGoogleMaps || !mapRef.current) return;
      
      try {
        setIsLoading(true);
        await loadGoogleMapsAPI();
        
        const mapOptions: google.maps.MapOptions = {
          center: mapCenter,
          zoom: zoomLevel,
          mapTypeId: mapStyle as google.maps.MapTypeId,
          zoomControl: false,
          mapTypeControl: false,
          scaleControl: true,
          streetViewControl: false,
          rotateControl: false,
          fullscreenControl: false,
          restriction: {
            latLngBounds: {
              north: 37.0,
              south: 6.0,
              east: 97.0,
              west: 68.0,
            },
            strictBounds: false,
          },
          styles: mapStyle === 'satellite' ? [
            {
              featureType: "all",
              elementType: "labels",
              stylers: [{ visibility: "on" }]
            }
          ] : undefined
        };

        const map = new google.maps.Map(mapRef.current, mapOptions);
        setGoogleMap(map);
        setGoogleMapLoaded(true);

        // Add project markers to Google Maps
        getFilteredProjects().forEach((project) => {
          const marker = new google.maps.Marker({
            position: project.coordinates,
            map: map,
            title: project.name,
            icon: {
              url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
                <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="12" fill="${getMarkerColor(project.type)}" stroke="white" stroke-width="3"/>
                  <circle cx="16" cy="16" r="6" fill="white"/>
                </svg>
              `)}`,
              scaledSize: new google.maps.Size(32, 32),
              anchor: new google.maps.Point(16, 16),
            }
          });

          const infoWindow = new google.maps.InfoWindow({
            content: `
              <div style="padding: 10px; max-width: 300px;">
                <img src="${project.image}" alt="${project.name}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;">
                <h4 style="margin: 0 0 4px 0; font-size: 16px; font-weight: bold;">${project.name}</h4>
                <p style="margin: 0 0 8px 0; color: #666; font-size: 14px;">${project.city}, ${project.state}</p>
                <p style="margin: 0 0 8px 0; font-size: 13px; line-height: 1.4;">${project.description}</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="background: ${getMarkerColor(project.type)}; color: white; padding: 4px 8px; border-radius: 12px; font-size: 12px;">
                    ${getStatusText(project.type)}
                  </span>
                  <a href="https://maps.google.com/?q=${project.coordinates.lat},${project.coordinates.lng}" target="_blank" 
                     style="color: #1976d2; text-decoration: none; font-size: 12px;">
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            `
          });

          marker.addListener('click', () => {
            if (selectedProject?.id === project.id) {
              infoWindow.close();
              setSelectedProject(null);
            } else {
              infoWindow.open(map, marker);
              setSelectedProject(project);
              map.setCenter(project.coordinates);
              map.setZoom(14);
            }
          });
        });

        setIsLoading(false);
      } catch (error) {
        console.error('Failed to load Google Maps:', error);
        setUseGoogleMaps(false);
        setIsLoading(false);
        // Fallback to custom map
        loadCustomMap();
      }
    };

    const loadCustomMap = () => {
      if (mapRef.current) {
        setIsLoading(true);
        setTimeout(() => {
          initializeCustomMap();
          setIsLoading(false);
        }, 500);
      }
    };

    if (useGoogleMaps) {
      initializeGoogleMaps();
    } else {
      loadCustomMap();
    }
  }, [mapCenter, zoomLevel, mapStyle, locationFilter, useGoogleMaps]);

  // Helper function to get marker colors
  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'completed': return '#10b981';
      case 'ongoing': return '#f97316';
      case 'upcoming': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  // Advanced Map with drag and zoom functionality (Custom Map Fallback)
  const initializeCustomMap = () => {
      if (mapRef.current) {
        setIsLoading(true);
        setTimeout(() => {
          initializeMap();
          setIsLoading(false);
        }, 500);
      }
    };

    if (useGoogleMaps) {
      initializeGoogleMaps();
    } else {
      loadCustomMap();
    }
  }, [mapCenter, zoomLevel, mapStyle, locationFilter, useGoogleMaps]);

  // Helper function to get marker colors
  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'completed': return '#10b981';
      case 'ongoing': return '#f97316';
      case 'upcoming': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  // Advanced Map with drag and zoom functionality (Custom Map Fallback)
  const initializeCustomMap = () => {
    if (!mapRef.current) return;

      // Create advanced interactive map like Google Maps/Uber
      const mapContainer = mapRef.current;
      
      // Clear any existing content
      mapContainer.innerHTML = '';
      
      // Create map background based on style with enhanced visuals
      const mapBackground = document.createElement('div');
      mapBackground.className = 'w-full h-full relative overflow-hidden transition-transform duration-300 ease-out';
      mapBackground.style.transform = `translate(${mapOffset.x}px, ${mapOffset.y}px) scale(${1 + (zoomLevel - 6) * 0.1})`;
      mapContentRef.current = mapBackground;
      
      // Set background based on map style - focused on India
      let backgroundStyle = '';
      let overlayClass = '';
      
      switch (mapStyle) {
        case 'satellite':
          backgroundStyle = `
            background: 
              radial-gradient(ellipse at 35% 40%, rgba(34, 197, 94, 0.4) 0%, transparent 60%),
              radial-gradient(ellipse at 65% 60%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(245, 158, 11, 0.2) 0%, transparent 40%),
              linear-gradient(180deg, #0c4a6e 0%, #065f46 25%, #059669 50%, #d97706 75%, #92400e 100%);
            background-attachment: fixed;
          `;
          overlayClass = 'bg-gradient-to-br from-blue-900/40 via-green-800/30 to-orange-800/30';
          break;
        case 'hybrid':
          backgroundStyle = `
            background: 
              linear-gradient(45deg, rgba(34, 197, 94, 0.1) 25%, transparent 25%),
              linear-gradient(-45deg, rgba(34, 197, 94, 0.1) 25%, transparent 25%),
              linear-gradient(180deg, #1e40af 0%, #047857 40%, #92400e 100%);
            background-size: 15px 15px, 15px 15px, 100% 100%;
            background-position: 0 0, 7px 7px, center;
          `;
          overlayClass = 'bg-gradient-to-br from-blue-800/15 to-green-800/15';
          break;
        case 'terrain':
          backgroundStyle = `
            background: 
              radial-gradient(circle at 30% 20%, rgba(168, 85, 247, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 70% 80%, rgba(245, 158, 11, 0.3) 0%, transparent 50%),
              linear-gradient(180deg, #7c3aed 0%, #059669 25%, #d97706 50%, #92400e 75%, #451a03 100%);
          `;
          overlayClass = 'bg-gradient-to-br from-purple-900/20 via-green-800/20 to-orange-900/20';
          break;
        default: // roadmap
          backgroundStyle = `
            background: linear-gradient(180deg, #dbeafe 0%, #dcfce7 25%, #fef3c7 50%, #fed7aa 75%, #fecaca 100%);
          `;
          overlayClass = 'bg-white/20';
      }
      
      mapBackground.style.cssText = backgroundStyle;
      
      // Add overlay
      const overlay = document.createElement('div');
      overlay.className = `absolute inset-0 ${overlayClass}`;
      mapBackground.appendChild(overlay);
      
      // Add road network for roadmap style
      if (mapStyle === 'roadmap') {
        const roadNetwork = document.createElement('div');
        roadNetwork.innerHTML = `
          <svg class="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="roads" patternUnits="userSpaceOnUse" width="100" height="100">
                <path d="M0,50 L100,50 M50,0 L50,100" stroke="#4a5568" stroke-width="2" opacity="0.4"/>
                <path d="M0,25 L100,25 M0,75 L100,75 M25,0 L25,100 M75,0 L75,100" stroke="#6b7280" stroke-width="1" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#roads)" />
            <!-- Major highways -->
            <path d="M0,30 Q50,20 100,40" stroke="#ef4444" stroke-width="3" opacity="0.6" fill="none"/>
            <path d="M20,0 Q40,50 60,100" stroke="#3b82f6" stroke-width="3" opacity="0.6" fill="none"/>
            <path d="M80,0 Q60,30 40,100" stroke="#10b981" stroke-width="2" opacity="0.5" fill="none"/>
          </svg>
        `;
        mapBackground.appendChild(roadNetwork);
      }
      
      // Add India's outline and state boundaries
      const boundaries = document.createElement('div');
      boundaries.innerHTML = `
        <svg class="absolute inset-0 w-full h-full pointer-events-none opacity-60" xmlns="http://www.w3.org/2000/svg">
          <!-- India's main outline -->
          <path d="M25,15 Q35,12 45,15 Q55,18 65,20 Q75,25 80,35 Q82,45 80,55 Q78,65 75,70 Q70,75 65,78 Q55,80 45,78 Q35,75 30,70 Q25,65 22,55 Q20,45 22,35 Q24,25 25,15 Z" 
                fill="none" stroke="#1f2937" stroke-width="2" opacity="0.8" />
          
          <!-- Gujarat state boundary -->
          <path d="M20,35 Q28,32 35,35 Q42,38 40,45 Q38,52 35,55 Q28,58 20,55 Q15,52 15,45 Q15,38 20,35 Z" 
                fill="rgba(34, 197, 94, 0.1)" stroke="#059669" stroke-width="1.5" stroke-dasharray="3,2" />
          <text x="27" y="42" text-anchor="middle" class="text-sm fill-green-700 font-bold">GUJARAT</text>
          
          <!-- Rajasthan state boundary -->
          <path d="M35,18 Q45,15 55,18 Q60,22 58,30 Q55,35 50,38 Q42,40 35,38 Q30,35 30,28 Q30,22 35,18 Z" 
                fill="rgba(59, 130, 246, 0.1)" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2" />
          <text x="44" y="28" text-anchor="middle" class="text-sm fill-blue-700 font-bold">RAJASTHAN</text>
          
          <!-- Major cities with detailed positioning -->
          <!-- Ahmedabad -->
          <g transform="translate(32, 45)">
            <circle r="2" fill="#059669" stroke="white" stroke-width="1"/>
            <text x="0" y="-6" text-anchor="middle" class="text-xs fill-gray-800 font-semibold">Ahmedabad</text>
            <text x="0" y="12" text-anchor="middle" class="text-xs fill-gray-600">Capital of Gujarat</text>
          </g>
          
          <!-- Surat -->
          <g transform="translate(25, 52)">
            <circle r="1.5" fill="#f97316" stroke="white" stroke-width="1"/>
            <text x="0" y="-6" text-anchor="middle" class="text-xs fill-gray-800 font-semibold">Surat</text>
            <text x="0" y="10" text-anchor="middle" class="text-xs fill-gray-600">Diamond City</text>
          </g>
          
          <!-- Udaipur -->
          <g transform="translate(48, 28)">
            <circle r="1.5" fill="#2563eb" stroke="white" stroke-width="1"/>
            <text x="0" y="-6" text-anchor="middle" class="text-xs fill-gray-800 font-semibold">Udaipur</text>
            <text x="0" y="10" text-anchor="middle" class="text-xs fill-gray-600">City of Lakes</text>
          </g>
          
          <!-- Vadodara -->
          <g transform="translate(28, 48)">
            <circle r="1.5" fill="#059669" stroke="white" stroke-width="1"/>
            <text x="0" y="-6" text-anchor="middle" class="text-xs fill-gray-800 font-semibold">Vadodara</text>
          </g>
          
          <!-- Rajkot -->
          <g transform="translate(22, 48)">
            <circle r="1.5" fill="#f97316" stroke="white" stroke-width="1"/>
            <text x="0" y="-6" text-anchor="middle" class="text-xs fill-gray-800 font-semibold">Rajkot</text>
          </g>
          
          <!-- Gandhinagar -->
          <g transform="translate(34, 42)">
            <circle r="1.5" fill="#059669" stroke="white" stroke-width="1"/>
            <text x="0" y="-6" text-anchor="middle" class="text-xs fill-gray-800 font-semibold">Gandhinagar</text>
          </g>
          
          <!-- State labels with better positioning -->
          <text x="50" y="12" text-anchor="middle" class="text-lg fill-gray-800 font-bold opacity-40">INDIA</text>
          
          <!-- Water bodies (Arabian Sea) -->
          <path d="M10,30 Q15,40 10,50 Q5,55 8,60 Q12,65 15,60 Q18,55 15,50 Q12,45 15,40 Q18,35 15,30 Q12,25 10,30 Z" 
                fill="rgba(59, 130, 246, 0.2)" stroke="#2563eb" stroke-width="1" opacity="0.6" />
          <text x="12" y="48" text-anchor="middle" class="text-xs fill-blue-700 font-medium transform rotate-90">Arabian Sea</text>
        </svg>
      `;
      mapBackground.appendChild(boundaries);
      
      // Add project markers
      const markersContainer = document.createElement('div');
      markersContainer.className = 'absolute inset-0';
      markersContainer.innerHTML = getProjectMarkersHTML();
      mapBackground.appendChild(markersContainer);
      
  // Update Google Maps when properties change
  useEffect(() => {
    if (googleMap) {
      googleMap.setCenter(mapCenter);
      googleMap.setZoom(zoomLevel);
      googleMap.setMapTypeId(mapStyle as google.maps.MapTypeId);
    }
  }, [googleMap, mapCenter, zoomLevel, mapStyle]);

  // Custom map initialization (fallback)
  useEffect(() => {
    const initializeCustomMap = () => {
      if (!mapRef.current || useGoogleMaps) return;

      // Create advanced interactive map like Google Maps/Uber
      const mapContainer = mapRef.current;
      
      // Clear any existing content
      mapContainer.innerHTML = '';
      
      // Create map background based on style with enhanced visuals
      const mapBackground = document.createElement('div');
      mapBackground.className = 'w-full h-full relative overflow-hidden transition-transform duration-300 ease-out';
      mapBackground.style.transform = `translate(${mapOffset.x}px, ${mapOffset.y}px) scale(${1 + (zoomLevel - 6) * 0.1})`;
      mapContentRef.current = mapBackground;

  // Mouse and touch event handlers for drag functionality
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - mapOffset.x, y: e.clientY - mapOffset.y });
  }, [mapOffset]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    const newOffset = {
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    };
    setMapOffset(newOffset);
  }, [isDragging, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Touch events for mobile
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    setIsDragging(true);
    setDragStart({ x: touch.clientX - mapOffset.x, y: touch.clientY - mapOffset.y });
  }, [mapOffset]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const touch = e.touches[0];
    const newOffset = {
      x: touch.clientX - dragStart.x,
      y: touch.clientY - dragStart.y
    };
    setMapOffset(newOffset);
  }, [isDragging, dragStart]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Filter projects with search functionality
  const getFilteredProjects = () => {
    let filtered = projectLocations;
    
    // Apply location/status filter
    switch (locationFilter) {
      case 'gujarat':
        filtered = filtered.filter(p => p.state.toLowerCase() === 'gujarat');
        break;
      case 'rajasthan':
        filtered = filtered.filter(p => p.state.toLowerCase() === 'rajasthan');
        break;
      case 'completed':
        filtered = filtered.filter(p => p.type === 'completed');
        break;
      case 'ongoing':
        filtered = filtered.filter(p => p.type === 'ongoing');
        break;
      case 'upcoming':
        filtered = filtered.filter(p => p.type === 'upcoming');
        break;
    }

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const getProjectMarkersHTML = () => {
    const filteredProjects = getFilteredProjects();
    return filteredProjects.map((project, index) => {
      const position = calculatePosition(project.coordinates.lat, project.coordinates.lng);
      const isSelected = selectedProject?.id === project.id;
      const colorClass = getStatusColor(project.type);
      
      // Convert bg-color to actual color for inline styles
      const colorMap = {
        'bg-green-500': '#10b981',
        'bg-orange-500': '#f97316', 
        'bg-blue-500': '#3b82f6',
        'bg-gray-500': '#6b7280'
      };
      const color = colorMap[colorClass as keyof typeof colorMap] || '#6b7280';
      
      return `
        <div class="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto group" 
             style="left: ${position.x}%; top: ${position.y}%; z-index: 15; transition: all 0.3s ease;"
             onclick="window.selectProject('${project.id}')"
             onmouseenter="this.style.transform = 'translate(-50%, -50%) scale(1.2)'"
             onmouseleave="this.style.transform = 'translate(-50%, -50%) scale(${isSelected ? 1.1 : 1})'">
          
          <!-- Main marker -->
          <div class="relative ${isSelected ? 'scale-110' : 'scale-100'}" style="transition: all 0.3s ease;">
            <div class="w-8 h-8 rounded-full border-3 border-white shadow-xl flex items-center justify-center" 
                 style="background-color: ${color};">
              <svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/>
              </svg>
            </div>
            
            <!-- Pulsing ring -->
            <div class="absolute inset-0 w-8 h-8 rounded-full opacity-30 animate-ping" 
                 style="background-color: ${color};"></div>
            
            <!-- Project info popup -->
            ${isSelected ? `
              <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-white rounded-xl shadow-2xl p-4 min-w-64 border border-gray-200 z-20"
                   style="animation: fadeInUp 0.3s ease-out;">
                <div class="flex items-start space-x-3 mb-3">
                  <img src="${project.image}" alt="${project.name}" class="w-16 h-16 rounded-lg object-cover flex-shrink-0">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900 text-sm mb-1">${project.name}</h4>
                    <p class="text-gray-600 text-xs mb-2">${project.city}, ${project.state}</p>
                    <div class="flex items-center justify-between">
                      <span class="px-2 py-1 rounded-full text-xs text-white" style="background-color: ${color};">
                        ${getStatusText(project.type)}
                      </span>
                      <button onclick="event.stopPropagation(); window.open('https://www.mapsofindia.net/maps/gujarat/', '_blank')" 
                              class="text-blue-600 hover:text-blue-800 text-xs font-medium underline">
                        View on Map
                      </button>
                    </div>
                  </div>
                </div>
                <p class="text-gray-600 text-xs leading-relaxed">${project.description}</p>
                
                <!-- Arrow pointing down -->
                <div class="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0" 
                     style="border-left: 8px solid transparent; border-right: 8px solid transparent; border-top: 8px solid white; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));"></div>
              </div>
            ` : `
              <!-- Hover tooltip -->
              <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-black/80 text-white rounded-lg px-3 py-2 text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                ${project.name}
                <div class="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0" 
                     style="border-left: 4px solid transparent; border-right: 4px solid transparent; border-top: 4px solid rgba(0,0,0,0.8);"></div>
              </div>
            `}
          </div>
        </div>
      `;
    }).join('');
  };

  // Global function for marker clicks
  useEffect(() => {
    (window as any).selectProject = (projectId: string) => {
      const project = projectLocations.find(p => p.id === projectId);
      if (project) {
        handleProjectClick(project);
      }
    };
    
    (window as any).removeMarker = (markerId: string) => {
      removeUserMarker(markerId);
    };
    
    return () => {
      delete (window as any).selectProject;
      delete (window as any).removeMarker;
    };
  }, []);

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 1, 15));
    setMapCenter(mapCenter); // Trigger re-render
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 1, 3));
    setMapCenter(mapCenter); // Trigger re-render
  };

  const handleRecenter = () => {
    setMapOffset({ x: 0, y: 0 });
    setMapCenter({ lat: 23.0225, lng: 72.5714 });
    setZoomLevel(6);
  };

  const handleProjectClick = (project: ProjectLocation) => {
    setSelectedProject(project);
    setMapCenter(project.coordinates);
    setZoomLevel(14);
  };

  const getStatusColor = (type: string) => {
    switch (type) {
      case 'completed': return 'bg-green-500';
      case 'ongoing': return 'bg-orange-500';
      case 'upcoming': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColorClass = (type: string) => {
    switch (type) {
      case 'completed': return 'bg-green-500';
      case 'ongoing': return 'bg-orange-500';
      case 'upcoming': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (type: string) => {
    switch (type) {
      case 'completed': return 'Completed';
      case 'ongoing': return 'Ongoing';
      case 'upcoming': return 'Upcoming';
      default: return 'Unknown';
    }
  };

  const calculatePosition = (lat: number, lng: number) => {
    // Convert lat/lng to pixel position based on India's map bounds
    const indiaBounds = {
      north: 35.0,  // Kashmir region
      south: 8.0,   // Kerala/Tamil Nadu
      east: 97.0,   // Arunachal Pradesh  
      west: 68.0    // Gujarat/Rajasthan border
    };
    
    const x = ((lng - indiaBounds.west) / (indiaBounds.east - indiaBounds.west)) * 100;
    const y = ((indiaBounds.north - lat) / (indiaBounds.north - indiaBounds.south)) * 100;
    
    // Adjust for India's geographical shape and focus on western states
    const adjustedX = Math.max(10, Math.min(85, x * 0.7 + 15)); // Focus on western region
    const adjustedY = Math.max(15, Math.min(80, y * 0.8 + 10)); // Focus on central-north region
    
    return { x: adjustedX, y: adjustedY };
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden ${isFullscreen ? 'fixed inset-4 z-50' : ''}`}>
      {/* Advanced Map Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate(-50%, 10px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.7; }
        }
        @keyframes mapLoad {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .map-container {
          cursor: ${isDragging ? 'grabbing' : 'grab'};
          user-select: none;
          touch-action: none;
        }
        .map-loading {
          animation: mapLoad 0.5s ease-out;
        }
        .marker-hover:hover {
          filter: brightness(1.2) drop-shadow(0 4px 8px rgba(0,0,0,0.3));
          transform: scale(1.1);
        }
        .search-input:focus {
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
      `}</style>
      
      {/* Header with Search */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">H&K BUILDCON - Interactive Map</h3>
            <p className="text-gray-600">Drag, zoom, and explore our construction projects across India</p>
          </div>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
          </button>
        </div>
        
        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects, cities, or states..."
            className="search-input w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Location Input Section */}
        <div className="space-y-3">
          <div className="flex space-x-2">
            <button
              onClick={getCurrentLocation}
              disabled={isLoading}
              className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm font-medium"
            >
              <Target className="h-4 w-4 mr-2" />
              {isLoading ? 'Getting Location...' : 'Get My Location'}
            </button>
            <button
              onClick={() => setShowLocationInput(!showLocationInput)}
              className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center"
            >
              <Crosshair className="h-4 w-4" />
            </button>
          </div>

          {showLocationInput && (
            <div className="bg-gray-100 p-4 rounded-lg space-y-3">
              <h4 className="font-medium text-gray-900 text-sm">Add Custom Location</h4>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  step="any"
                  value={customLocation.lat}
                  onChange={(e) => setCustomLocation(prev => ({ ...prev, lat: e.target.value }))}
                  placeholder="Latitude"
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <input
                  type="number"
                  step="any"
                  value={customLocation.lng}
                  onChange={(e) => setCustomLocation(prev => ({ ...prev, lng: e.target.value }))}
                  placeholder="Longitude"
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={addCustomLocation}
                  className="flex-1 bg-purple-500 text-white px-3 py-2 rounded-lg hover:bg-purple-600 transition-colors text-sm font-medium"
                >
                  Add Location
                </button>
                <button
                  onClick={() => setShowLocationInput(false)}
                  className="px-3 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors text-sm"
                >
                  Cancel
                </button>
              </div>
              <div className="text-xs text-gray-500">
                Example: Ahmedabad (23.0225, 72.5714)
              </div>
            </div>
          )}
        </div>
      </div>      <div className={`flex ${isFullscreen ? 'h-[calc(100vh-250px)]' : 'h-[600px]'}`}>
        {/* Interactive Map Container */}
        <div className="flex-1 relative">
          {/* Loading Overlay */}
          {isLoading && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-30 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">Loading map...</p>
              </div>
            </div>
          )}
          
          {/* Map Container with Drag Support */}
          <div 
            ref={mapRef} 
            className={`map-container w-full h-full relative overflow-hidden ${isLoading ? '' : 'map-loading'}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          />
          
          {/* Enhanced Map Controls */}
          <div className="absolute top-4 right-4 z-20 flex flex-col space-y-2">
            {/* Zoom Controls */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <button
                onClick={handleZoomIn}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors border-b border-gray-200"
                title="Zoom In"
              >
                <Plus className="h-4 w-4 text-gray-600" />
              </button>
              <button
                onClick={handleZoomOut}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors border-b border-gray-200"
                title="Zoom Out"
              >
                <Minus className="h-4 w-4 text-gray-600" />
              </button>
              <button
                onClick={handleRecenter}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
                title="Recenter Map"
              >
                <Locate className="h-4 w-4 text-gray-600" />
              </button>
            </div>
            
            {/* Map Style Selector */}
            <div className="bg-white rounded-lg shadow-lg p-2">
              <div className="flex items-center space-x-1">
                <Layers className="h-3 w-3 text-gray-400" />
                <select
                  value={mapStyle}
                  onChange={(e) => {
                    setMapStyle(e.target.value as any);
                    setMapCenter({ ...mapCenter }); // Trigger re-render
                  }}
                  className="text-xs border-none bg-transparent focus:outline-none cursor-pointer"
                  title="Map Style"
                >
                  <option value="satellite">🛰️ Satellite</option>
                  <option value="hybrid">🗺️ Hybrid</option>
                  <option value="roadmap">📍 Roadmap</option>
                  <option value="terrain">🏔️ Terrain</option>
                </select>
              </div>
            </div>

            {/* Location Filter Menu */}
            <div className="bg-white rounded-lg shadow-lg p-2">
              <select
                value={locationFilter}
                onChange={(e) => {
                  setLocationFilter(e.target.value as any);
                }}
                className="text-xs border-none bg-transparent focus:outline-none cursor-pointer"
                title="Filter Locations"
              >
                <option value="all">🔍 All Projects</option>
                <option value="gujarat">🏛️ Gujarat</option>
                <option value="rajasthan">🏰 Rajasthan</option>
                <option value="completed">✅ Completed</option>
                <option value="ongoing">🚧 Ongoing</option>
                <option value="upcoming">📅 Upcoming</option>
              </select>
            </div>
          </div>

          {/* Enhanced Status Indicators */}
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg z-20">
            <div className="flex items-center space-x-3 text-sm text-gray-700">
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4 text-orange-500" />
                <span className="font-medium">{getFilteredProjects().length}</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-gray-500">Zoom:</span>
                <span className="font-medium">{zoomLevel}</span>
              </div>
              {searchQuery && (
                <div className="flex items-center space-x-1">
                  <Search className="h-3 w-3 text-blue-500" />
                  <span className="text-blue-600 text-xs">"{searchQuery}"</span>
                </div>
              )}
              {isDragging && (
                <div className="flex items-center space-x-1">
                  <Navigation className="h-3 w-3 text-green-500 animate-pulse" />
                  <span className="text-green-600 text-xs">Dragging</span>
                </div>
              )}
            </div>
          </div>

          {/* Map Type Badge */}
          <div className="absolute top-4 left-4 bg-black/70 text-white rounded-lg px-3 py-1 text-xs font-medium z-20">
            {mapStyle === 'satellite' && '🇮🇳 India - Satellite View'}
            {mapStyle === 'hybrid' && '🇮🇳 India - Hybrid View'}
            {mapStyle === 'roadmap' && '🇮🇳 India - Street Map'}
            {mapStyle === 'terrain' && '🇮� India - Terrain View'}
          </div>
        </div>

        {/* Project Details Sidebar */}
        <div className={`bg-gray-50 p-6 ${isFullscreen ? 'w-96' : 'w-80'} overflow-y-auto`}>
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-semibold text-gray-900">Project Locations</h4>
            <span className="text-sm text-gray-500">{getFilteredProjects().length} Projects</span>
          </div>

          {/* Location Filter Buttons */}
          <div className="mb-4 grid grid-cols-2 gap-2">
            <button
              onClick={() => setLocationFilter('all')}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                locationFilter === 'all' 
                  ? 'bg-orange-500 text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              All Projects
            </button>
            <button
              onClick={() => setLocationFilter('gujarat')}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                locationFilter === 'gujarat' 
                  ? 'bg-green-500 text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              Gujarat
            </button>
            <button
              onClick={() => setLocationFilter('rajasthan')}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                locationFilter === 'rajasthan' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              Rajasthan
            </button>
            <button
              onClick={() => setLocationFilter('completed')}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                locationFilter === 'completed' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              Completed
            </button>
          </div>

          <div className="space-y-3 mb-6">
            {getFilteredProjects().map((project) => (
              <div
                key={project.id}
                className={`p-4 rounded-lg cursor-pointer transition-all ${
                  selectedProject?.id === project.id 
                    ? 'bg-orange-100 border-2 border-orange-300 shadow-md' 
                    : 'bg-white hover:bg-gray-100 border border-gray-200 hover:shadow-md'
                }`}
                onClick={() => handleProjectClick(project)}
              >
                <div className="flex items-start space-x-3">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h5 className="font-medium text-gray-900 text-sm mb-1 truncate">{project.name}</h5>
                    <p className="text-xs text-gray-600 mb-2">{project.city}, {project.state}</p>
                    <div className="flex items-center justify-between">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(project.type)}`}></div>
                      <span className="text-xs text-gray-500">{getStatusText(project.type)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedProject && (
            <div className="bg-white rounded-lg border border-gray-200 p-4 sticky bottom-0">
              <div className="flex items-start space-x-3 mb-3">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h5 className="font-semibold text-gray-900 mb-1">{selectedProject.name}</h5>
                  <p className="text-sm text-gray-600 mb-2">{selectedProject.description}</p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 text-orange-500" />
                  <span className="text-xs">{selectedProject.address}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Status:</span>
                  <span className={`px-3 py-1 rounded-full text-xs text-white ${getStatusColor(selectedProject.type)}`}>
                    {getStatusText(selectedProject.type)}
                  </span>
                </div>
              </div>
              
              <button
                onClick={() => {
                  if (selectedProject) {
                    const mapUrl = selectedProject.state === 'Gujarat' 
                      ? 'https://www.mapsofindia.net/maps/gujarat/'
                      : 'https://www.mapsofindia.net/maps/rajasthan/';
                    window.open(mapUrl, '_blank');
                  }
                }}
                className="w-full mt-3 bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium flex items-center justify-center"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View State Map
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-600">Completed ({getFilteredProjects().filter(p => p.type === 'completed').length})</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-gray-600">Ongoing ({getFilteredProjects().filter(p => p.type === 'ongoing').length})</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-gray-600">Upcoming ({getFilteredProjects().filter(p => p.type === 'upcoming').length})</span>
            </div>
          </div>
            <div className="text-xs text-gray-500 flex items-center">
            <span>🇮🇳 Interactive India Map</span>
            <span className="mx-2">•</span>
            <span>GPS Location • Custom Coordinates</span>
            <span className="mx-2">•</span>
            <span>Real-time like Google Maps</span>
          </div>
        </div>
      </div>
    </div>
  );
};