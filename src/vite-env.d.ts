/// <reference types="vite/client" />

// Google Maps API TypeScript declarations
declare global {
  interface Window {
    google: {
      maps: {
        Map: new (element: HTMLElement, options: google.maps.MapOptions) => google.maps.Map;
        Marker: new (options: google.maps.MarkerOptions) => google.maps.Marker;
        InfoWindow: new (options?: google.maps.InfoWindowOptions) => google.maps.InfoWindow;
        event: {
          trigger: (instance: any, eventName: string) => void;
        };
        Size: new (width: number, height: number) => google.maps.Size;
        Point: new (x: number, y: number) => google.maps.Point;
        Animation: {
          DROP: google.maps.Animation;
        };
        MapTypeId: {
          ROADMAP: google.maps.MapTypeId;
          SATELLITE: google.maps.MapTypeId;
          HYBRID: google.maps.MapTypeId;
          TERRAIN: google.maps.MapTypeId;
        };
      };
    };
  }

  namespace google.maps {
    interface MapOptions {
      center: { lat: number; lng: number };
      zoom: number;
      mapTypeId?: MapTypeId;
      zoomControl?: boolean;
      mapTypeControl?: boolean;
      scaleControl?: boolean;
      streetViewControl?: boolean;
      rotateControl?: boolean;
      fullscreenControl?: boolean;
      restriction?: {
        latLngBounds: {
          north: number;
          south: number;
          east: number;
          west: number;
        };
        strictBounds: boolean;
      };
      styles?: any[];
    }

    interface MarkerOptions {
      position: { lat: number; lng: number };
      map: Map;
      title?: string;
      icon?: {
        url: string;
        scaledSize: Size;
        anchor: Point;
      };
      animation?: Animation;
    }

    interface InfoWindowOptions {
      content?: string;
    }

    interface Map {
      setCenter(center: { lat: number; lng: number }): void;
      setZoom(zoom: number): void;
      setMapTypeId(mapTypeId: MapTypeId): void;
      panTo(position: { lat: number; lng: number }): void;
    }

    interface Marker {
      setMap(map: Map | null): void;
      addListener(eventName: string, handler: () => void): void;
    }

    interface InfoWindow {
      open(map: Map, marker?: Marker): void;
      close(): void;
    }

    enum MapTypeId {
      ROADMAP = 'roadmap',
      SATELLITE = 'satellite',
      HYBRID = 'hybrid',
      TERRAIN = 'terrain'
    }

    enum Animation {
      DROP = 1
    }

    class Size {
      constructor(width: number, height: number);
    }

    class Point {
      constructor(x: number, y: number);
    }
  }
}

// Google Maps types
declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
  
  namespace google {
    namespace maps {
      class Map {
        constructor(element: HTMLElement, options: any);
        setCenter(latLng: any): void;
        setZoom(zoom: number): void;
        getZoom(): number | undefined;
        getCenter(): any;
        panTo(latLng: any): void;
        setMapTypeId(mapTypeId: any): void;
        addListener(event: string, callback: () => void): void;
      }
      
      class Marker {
        constructor(options: any);
        setMap(map: Map | null): void;
        addListener(event: string, callback: () => void): void;
      }
      
      class InfoWindow {
        constructor();
        setContent(content: string): void;
        open(map: Map, marker: Marker): void;
      }
      
      namespace event {
        function trigger(instance: any, event: string): void;
      }
      
      enum MapTypeId {
        ROADMAP = 'roadmap',
        SATELLITE = 'satellite',
        HYBRID = 'hybrid',
        TERRAIN = 'terrain'
      }
      
      enum ControlPosition {
        TOP_CENTER = 1,
      }
      
      enum MapTypeControlStyle {
        HORIZONTAL_BAR = 1,
      }
      
      enum SymbolPath {
        CIRCLE = 0,
      }
      
      enum Animation {
        DROP = 1,
      }
    }
  }
}
