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

export const InteractiveMapNew: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectLocation | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [locationFilter, setLocationFilter] = useState<'all' | 'gujarat' | 'rajasthan' | 'completed' | 'ongoing' | 'upcoming'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [googleMap, setGoogleMap] = useState<google.maps.Map | null>(null);
  const [mapMarkers, setMapMarkers] = useState<google.maps.Marker[]>([]);
  const [currentInfoWindow, setCurrentInfoWindow] = useState<google.maps.InfoWindow | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  // Initialize Google Maps
  useEffect(() => {
    const initializeGoogleMaps = async () => {
      if (!mapRef.current) return;
      
      try {
        setIsLoading(true);
        await loadGoogleMapsAPI();
        
        const mapOptions: google.maps.MapOptions = {
          center: { lat: 23.0225, lng: 72.5714 }, // Center on Gujarat
          zoom: 7,
          mapTypeId: google.maps.MapTypeId.SATELLITE,
          zoomControl: true,
          mapTypeControl: true,
          scaleControl: true,
          streetViewControl: true,
          rotateControl: false,
          fullscreenControl: true,
          restriction: {
            latLngBounds: {
              north: 37.0,
              south: 6.0,
              east: 97.0,
              west: 68.0,
            },
            strictBounds: false,
          },
          styles: [
            {
              featureType: "administrative.country",
              elementType: "geometry.stroke",
              stylers: [{ color: "#ff6b35" }, { weight: 2 }]
            },
            {
              featureType: "administrative.province",
              elementType: "geometry.stroke", 
              stylers: [{ color: "#4a90e2" }, { weight: 1.5 }]
            }
          ]
        };

        const map = new google.maps.Map(mapRef.current, mapOptions);
        setGoogleMap(map);
        
        // Add project markers
        createProjectMarkers(map);
        
        setIsLoading(false);
      } catch (error) {
        console.error('Failed to load Google Maps:', error);
        setIsLoading(false);
      }
    };

    initializeGoogleMaps();
  }, []);

  // Create markers for projects
  const createProjectMarkers = (map: google.maps.Map) => {
    // Clear existing markers
    mapMarkers.forEach(marker => marker.setMap(null));
    
    const newMarkers: google.maps.Marker[] = [];
    const filteredProjects = getFilteredProjects();

    filteredProjects.forEach((project) => {
      const markerColor = getMarkerColor(project.type);
      
      const marker = new google.maps.Marker({
        position: project.coordinates,
        map: map,
        title: project.name,
        icon: {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
            <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="15" fill="${markerColor}" stroke="white" stroke-width="4"/>
              <circle cx="20" cy="20" r="8" fill="white"/>
              <text x="20" y="25" text-anchor="middle" fill="${markerColor}" font-size="12" font-weight="bold">H&K</text>
            </svg>
          `)}`,
          scaledSize: new google.maps.Size(40, 40),
          anchor: new google.maps.Point(20, 20),
        },
        animation: google.maps.Animation.DROP
      });

      const infoWindow = new google.maps.InfoWindow({
        content: createInfoWindowContent(project)
      });

      marker.addListener('click', () => {
        // Close current info window
        if (currentInfoWindow) {
          currentInfoWindow.close();
        }
        
        // Open new info window
        infoWindow.open(map, marker);
        setCurrentInfoWindow(infoWindow);
        setSelectedProject(project);
        
        // Center map on project
        map.panTo(project.coordinates);
        map.setZoom(15);
      });

      newMarkers.push(marker);
    });

    setMapMarkers(newMarkers);
  };

  // Create info window content
  const createInfoWindowContent = (project: ProjectLocation) => {
    return `
      <div style="padding: 15px; max-width: 350px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
        <img src="${project.image}" alt="${project.name}" 
             style="width: 100%; height: 150px; object-fit: cover; border-radius: 12px; margin-bottom: 12px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
        
        <h3 style="margin: 0 0 6px 0; font-size: 18px; font-weight: bold; color: #1f2937;">${project.name}</h3>
        <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 14px; font-weight: 500;">📍 ${project.city}, ${project.state}</p>
        <p style="margin: 0 0 12px 0; font-size: 14px; line-height: 1.5; color: #374151;">${project.description}</p>
        <p style="margin: 0 0 12px 0; font-size: 13px; color: #6b7280;">🏠 ${project.address}</p>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <span style="background: ${getMarkerColor(project.type)}; color: white; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;">
            ${getStatusText(project.type)}
          </span>
          <span style="font-size: 12px; color: #6b7280;">📊 ${project.coordinates.lat.toFixed(4)}, ${project.coordinates.lng.toFixed(4)}</span>
        </div>
        
        <div style="display: flex; gap: 8px;">
          <a href="https://maps.google.com/?q=${project.coordinates.lat},${project.coordinates.lng}" target="_blank" 
             style="flex: 1; background: #4285f4; color: white; padding: 8px 12px; border-radius: 8px; text-decoration: none; text-align: center; font-size: 13px; font-weight: 500;">
            🗺️ Directions
          </a>
          <a href="https://www.google.com/search?q=${encodeURIComponent(project.name + ' ' + project.city)}" target="_blank"
             style="flex: 1; background: #34a853; color: white; padding: 8px 12px; border-radius: 8px; text-decoration: none; text-align: center; font-size: 13px; font-weight: 500;">
            🔍 More Info
          </a>
        </div>
      </div>
    `;
  };

  // Update markers when filters change
  useEffect(() => {
    if (googleMap) {
      createProjectMarkers(googleMap);
    }
  }, [locationFilter, searchQuery, googleMap]);

  // Filter projects based on current filters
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

  // Helper functions
  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'completed': return '#10b981';
      case 'ongoing': return '#f97316';
      case 'upcoming': return '#3b82f6';
      default: return '#6b7280';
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

  const getStatusColor = (type: string) => {
    switch (type) {
      case 'completed': return 'bg-green-500';
      case 'ongoing': return 'bg-orange-500';
      case 'upcoming': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const handleProjectClick = (project: ProjectLocation) => {
    if (googleMap) {
      googleMap.panTo(project.coordinates);
      googleMap.setZoom(15);
      setSelectedProject(project);
      
      // Find and trigger the marker click
      const marker = mapMarkers.find((m, index) => {
        const filteredProjects = getFilteredProjects();
        return filteredProjects[index]?.id === project.id;
      });
      
      if (marker) {
        google.maps.event.trigger(marker, 'click');
      }
    }
  };

  const handleMapTypeChange = (mapType: string) => {
    if (googleMap) {
      googleMap.setMapTypeId(mapType as google.maps.MapTypeId);
    }
  };

  const centerOnIndia = () => {
    if (googleMap) {
      googleMap.panTo({ lat: 23.0225, lng: 72.5714 });
      googleMap.setZoom(7);
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden ${isFullscreen ? 'fixed inset-4 z-50' : ''}`}>
      {/* Header with Search and Controls */}
      <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-blue-50">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">🇮🇳 H&K BUILDCON - Google Maps Integration</h3>
            <p className="text-gray-600">Professional interactive map powered by Google Maps API</p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={centerOnIndia}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
            >
              <Locate className="h-4 w-4" />
              <span>Center Map</span>
            </button>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
            </button>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects, cities, or descriptions..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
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

        {/* Map Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2">
            <Layers className="h-4 w-4 text-gray-500" />
            <select
              onChange={(e) => handleMapTypeChange(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="satellite">🛰️ Satellite</option>
              <option value="roadmap">🗺️ Roadmap</option>
              <option value="hybrid">🔄 Hybrid</option>
              <option value="terrain">⛰️ Terrain</option>
            </select>
          </div>

          <div className="flex items-center space-x-1">
            {['all', 'gujarat', 'rajasthan', 'completed', 'ongoing', 'upcoming'].map((filter) => (
              <button
                key={filter}
                onClick={() => setLocationFilter(filter as any)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  locationFilter === filter 
                    ? 'bg-orange-500 text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {filter === 'all' ? '🔍 All' : 
                 filter === 'gujarat' ? '🏛️ Gujarat' :
                 filter === 'rajasthan' ? '🏰 Rajasthan' :
                 filter === 'completed' ? '✅ Completed' :
                 filter === 'ongoing' ? '🚧 Ongoing' : '📅 Upcoming'}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className={`flex ${isFullscreen ? 'h-[calc(100vh-250px)]' : 'h-[600px]'}`}>
        {/* Google Maps Container */}
        <div className="flex-1 relative">
          {/* Loading Overlay */}
          {isLoading && (
            <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-30 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                <p className="text-lg font-medium text-gray-700">Loading Google Maps...</p>
                <p className="text-sm text-gray-500">Connecting to Google Maps API</p>
              </div>
            </div>
          )}
          
          {/* Google Maps */}
          <div 
            ref={mapRef} 
            className="w-full h-full"
            style={{ minHeight: '400px' }}
          />
          
          {/* Status Indicator */}
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg z-20">
            <div className="flex items-center space-x-3 text-sm text-gray-700">
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4 text-orange-500" />
                <span className="font-medium">{getFilteredProjects().length} Projects</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-xs">Google Maps API</span>
              </div>
            </div>
          </div>

          {/* Google Maps Badge */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 text-sm font-medium text-gray-700 shadow-lg z-20">
            🌏 Powered by Google Maps
          </div>
        </div>

        {/* Project Details Sidebar */}
        <div className={`bg-gray-50 p-6 ${isFullscreen ? 'w-96' : 'w-80'} overflow-y-auto border-l border-gray-200`}>
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-semibold text-gray-900">Project Locations</h4>
            <span className="text-sm text-gray-500 bg-orange-100 px-2 py-1 rounded-full">
              {getFilteredProjects().length} Found
            </span>
          </div>

          <div className="space-y-3 mb-6">
            {getFilteredProjects().map((project) => (
              <div
                key={project.id}
                className={`p-4 rounded-lg cursor-pointer transition-all border-2 ${
                  selectedProject?.id === project.id 
                    ? 'bg-orange-50 border-orange-300 shadow-md transform scale-105' 
                    : 'bg-white hover:bg-gray-50 border-gray-200 hover:shadow-md hover:border-gray-300'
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
                    <p className="text-xs text-gray-600 mb-2">📍 {project.city}, {project.state}</p>
                    <div className="flex items-center justify-between">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(project.type)}`}></div>
                      <span className="text-xs text-gray-500 font-medium">{getStatusText(project.type)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedProject && (
            <div className="bg-white rounded-lg border-2 border-orange-200 p-4 sticky bottom-0 shadow-lg">
              <div className="flex items-start space-x-3 mb-3">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-20 h-20 rounded-lg object-cover border-2 border-orange-200"
                />
                <div className="flex-1">
                  <h5 className="font-semibold text-gray-900 mb-1">{selectedProject.name}</h5>
                  <p className="text-sm text-gray-600 mb-2">{selectedProject.description}</p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm mb-3">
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
                    window.open(`https://maps.google.com/?q=${selectedProject.coordinates.lat},${selectedProject.coordinates.lng}`, '_blank');
                  }
                }}
                className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium flex items-center justify-center"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Open in Google Maps
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Legend */}
      <div className="p-4 bg-gradient-to-r from-gray-50 to-blue-50 border-t border-gray-200">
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
            <span>🌍 Real Google Maps • API Integration • Professional Navigation</span>
          </div>
        </div>
      </div>
    </div>
  );
};
