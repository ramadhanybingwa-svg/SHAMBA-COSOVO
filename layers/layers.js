var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Luengeracatchment_2 = new ol.format.GeoJSON();
var features_Luengeracatchment_2 = format_Luengeracatchment_2.readFeatures(json_Luengeracatchment_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Luengeracatchment_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Luengeracatchment_2.addFeatures(features_Luengeracatchment_2);
var lyr_Luengeracatchment_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Luengeracatchment_2, 
                style: style_Luengeracatchment_2,
                popuplayertitle: 'Luengera catchment',
                interactive: true,
                title: '<img src="styles/legend/Luengeracatchment_2.png" /> Luengera catchment'
            });
var format_ZigiCatchment_3 = new ol.format.GeoJSON();
var features_ZigiCatchment_3 = format_ZigiCatchment_3.readFeatures(json_ZigiCatchment_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZigiCatchment_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZigiCatchment_3.addFeatures(features_ZigiCatchment_3);
var lyr_ZigiCatchment_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZigiCatchment_3, 
                style: style_ZigiCatchment_3,
                popuplayertitle: 'Zigi Catchment ',
                interactive: true,
                title: '<img src="styles/legend/ZigiCatchment_3.png" /> Zigi Catchment '
            });
var format_TanzaniamajorRivers_4 = new ol.format.GeoJSON();
var features_TanzaniamajorRivers_4 = format_TanzaniamajorRivers_4.readFeatures(json_TanzaniamajorRivers_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TanzaniamajorRivers_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TanzaniamajorRivers_4.addFeatures(features_TanzaniamajorRivers_4);
var lyr_TanzaniamajorRivers_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TanzaniamajorRivers_4, 
                style: style_TanzaniamajorRivers_4,
                popuplayertitle: 'Tanzania major Rivers',
                interactive: true,
                title: '<img src="styles/legend/TanzaniamajorRivers_4.png" /> Tanzania major Rivers'
            });
var format_MiningAreadissolved_5 = new ol.format.GeoJSON();
var features_MiningAreadissolved_5 = format_MiningAreadissolved_5.readFeatures(json_MiningAreadissolved_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MiningAreadissolved_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MiningAreadissolved_5.addFeatures(features_MiningAreadissolved_5);
var lyr_MiningAreadissolved_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MiningAreadissolved_5, 
                style: style_MiningAreadissolved_5,
                popuplayertitle: 'Mining Area — dissolved',
                interactive: true,
                title: '<img src="styles/legend/MiningAreadissolved_5.png" /> Mining Area — dissolved'
            });
var format_zIgluengeraRivers_6 = new ol.format.GeoJSON();
var features_zIgluengeraRivers_6 = format_zIgluengeraRivers_6.readFeatures(json_zIgluengeraRivers_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_zIgluengeraRivers_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_zIgluengeraRivers_6.addFeatures(features_zIgluengeraRivers_6);
var lyr_zIgluengeraRivers_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_zIgluengeraRivers_6, 
                style: style_zIgluengeraRivers_6,
                popuplayertitle: 'zIg-luengera Rivers',
                interactive: true,
                title: '<img src="styles/legend/zIgluengeraRivers_6.png" /> zIg-luengera Rivers'
            });
var format_Initialcoordinates_7 = new ol.format.GeoJSON();
var features_Initialcoordinates_7 = format_Initialcoordinates_7.readFeatures(json_Initialcoordinates_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Initialcoordinates_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Initialcoordinates_7.addFeatures(features_Initialcoordinates_7);
var lyr_Initialcoordinates_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Initialcoordinates_7, 
                style: style_Initialcoordinates_7,
                popuplayertitle: 'Initial coordinates',
                interactive: true,
                title: '<img src="styles/legend/Initialcoordinates_7.png" /> Initial coordinates'
            });
var format_NewTargetCoordinates_8 = new ol.format.GeoJSON();
var features_NewTargetCoordinates_8 = format_NewTargetCoordinates_8.readFeatures(json_NewTargetCoordinates_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NewTargetCoordinates_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NewTargetCoordinates_8.addFeatures(features_NewTargetCoordinates_8);
var lyr_NewTargetCoordinates_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NewTargetCoordinates_8, 
                style: style_NewTargetCoordinates_8,
                popuplayertitle: 'New Target Coordinates',
                interactive: true,
                title: '<img src="styles/legend/NewTargetCoordinates_8.png" /> New Target Coordinates'
            });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_Luengeracatchment_2.setVisible(true);lyr_ZigiCatchment_3.setVisible(true);lyr_TanzaniamajorRivers_4.setVisible(true);lyr_MiningAreadissolved_5.setVisible(true);lyr_zIgluengeraRivers_6.setVisible(true);lyr_Initialcoordinates_7.setVisible(true);lyr_NewTargetCoordinates_8.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleHybrid_1,lyr_Luengeracatchment_2,lyr_ZigiCatchment_3,lyr_TanzaniamajorRivers_4,lyr_MiningAreadissolved_5,lyr_zIgluengeraRivers_6,lyr_Initialcoordinates_7,lyr_NewTargetCoordinates_8];
lyr_Luengeracatchment_2.set('fieldAliases', {'fid': 'fid', 'AREA': 'AREA', });
lyr_ZigiCatchment_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'AREA': 'AREA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_TanzaniamajorRivers_4.set('fieldAliases', {'fid': 'fid', 'ARCID': 'ARCID', 'GRID_CODE': 'GRID_CODE', 'FROM_NODE': 'FROM_NODE', 'TO_NODE': 'TO_NODE', 'Name': 'Name', });
lyr_MiningAreadissolved_5.set('fieldAliases', {'fid': 'fid', });
lyr_zIgluengeraRivers_6.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'name_en': 'name_en', 'waterway': 'waterway', 'covered': 'covered', 'width': 'width', 'depth': 'depth', 'layer': 'layer', 'blockage': 'blockage', 'tunnel': 'tunnel', 'natural': 'natural', 'water': 'water', 'source': 'source', 'name_sw': 'name_sw', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'id': 'id', 'River_name': 'River_name', 'Tributary': 'Tributary', 'Catchment': 'Catchment', 'Sub_basin': 'Sub_basin', 'Drainage': 'Drainage', });
lyr_Initialcoordinates_7.set('fieldAliases', {'id': 'id', 'lon': 'lon', 'lat': 'lat', 'Code': 'Code', 'Spatial Reference': 'Spatial Reference', 'Part Name': 'Part Name', 'Order': 'Order', 'Latitude Degrees': 'Latitude Degrees', 'Latitude Minutes': 'Latitude Minutes', 'Latitude Seconds': 'Latitude Seconds', 'Longitude Degrees': 'Longitude Degrees', 'Longitude Minutes': 'Longitude Minutes', 'Longitude Seconds': 'Longitude Seconds', });
lyr_NewTargetCoordinates_8.set('fieldAliases', {'S/N': 'S/N', 'Latitude (DD)': 'Latitude (DD)', 'Longitude (DD)': 'Longitude (DD)', 'D': 'D', });
lyr_Luengeracatchment_2.set('fieldImages', {'fid': 'TextEdit', 'AREA': 'TextEdit', });
lyr_ZigiCatchment_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'AREA': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_TanzaniamajorRivers_4.set('fieldImages', {'fid': 'TextEdit', 'ARCID': 'TextEdit', 'GRID_CODE': 'TextEdit', 'FROM_NODE': 'TextEdit', 'TO_NODE': 'TextEdit', 'Name': 'TextEdit', });
lyr_MiningAreadissolved_5.set('fieldImages', {'fid': 'TextEdit', });
lyr_zIgluengeraRivers_6.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', 'name_en': 'TextEdit', 'waterway': 'TextEdit', 'covered': 'TextEdit', 'width': 'TextEdit', 'depth': 'TextEdit', 'layer': 'TextEdit', 'blockage': 'TextEdit', 'tunnel': 'TextEdit', 'natural': 'TextEdit', 'water': 'TextEdit', 'source': 'TextEdit', 'name_sw': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'id': 'TextEdit', 'River_name': 'TextEdit', 'Tributary': 'TextEdit', 'Catchment': 'TextEdit', 'Sub_basin': 'TextEdit', 'Drainage': 'TextEdit', });
lyr_Initialcoordinates_7.set('fieldImages', {'id': 'Range', 'lon': 'TextEdit', 'lat': 'TextEdit', 'Code': 'TextEdit', 'Spatial Reference': 'TextEdit', 'Part Name': 'TextEdit', 'Order': 'Range', 'Latitude Degrees': 'Range', 'Latitude Minutes': 'Range', 'Latitude Seconds': 'TextEdit', 'Longitude Degrees': 'Range', 'Longitude Minutes': 'Range', 'Longitude Seconds': 'TextEdit', });
lyr_NewTargetCoordinates_8.set('fieldImages', {'S/N': 'Range', 'Latitude (DD)': 'TextEdit', 'Longitude (DD)': 'TextEdit', 'D': 'TextEdit', });
lyr_Luengeracatchment_2.set('fieldLabels', {'fid': 'no label', 'AREA': 'no label', });
lyr_ZigiCatchment_3.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'AREA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_TanzaniamajorRivers_4.set('fieldLabels', {'fid': 'no label', 'ARCID': 'no label', 'GRID_CODE': 'no label', 'FROM_NODE': 'no label', 'TO_NODE': 'no label', 'Name': 'no label', });
lyr_MiningAreadissolved_5.set('fieldLabels', {'fid': 'no label', });
lyr_zIgluengeraRivers_6.set('fieldLabels', {'fid': 'no label', 'name': 'no label', 'name_en': 'no label', 'waterway': 'no label', 'covered': 'no label', 'width': 'no label', 'depth': 'no label', 'layer': 'no label', 'blockage': 'no label', 'tunnel': 'no label', 'natural': 'no label', 'water': 'no label', 'source': 'no label', 'name_sw': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'id': 'no label', 'River_name': 'no label', 'Tributary': 'no label', 'Catchment': 'no label', 'Sub_basin': 'no label', 'Drainage': 'no label', });
lyr_Initialcoordinates_7.set('fieldLabels', {'id': 'no label', 'lon': 'no label', 'lat': 'no label', 'Code': 'no label', 'Spatial Reference': 'no label', 'Part Name': 'no label', 'Order': 'no label', 'Latitude Degrees': 'no label', 'Latitude Minutes': 'no label', 'Latitude Seconds': 'no label', 'Longitude Degrees': 'no label', 'Longitude Minutes': 'no label', 'Longitude Seconds': 'no label', });
lyr_NewTargetCoordinates_8.set('fieldLabels', {'S/N': 'inline label - visible with data', 'Latitude (DD)': 'no label', 'Longitude (DD)': 'no label', 'D': 'inline label - visible with data', });
lyr_NewTargetCoordinates_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});