var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Sousprefecturedesoubre_1 = new ol.format.GeoJSON();
var features_Sousprefecturedesoubre_1 = format_Sousprefecturedesoubre_1.readFeatures(json_Sousprefecturedesoubre_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sousprefecturedesoubre_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sousprefecturedesoubre_1.addFeatures(features_Sousprefecturedesoubre_1);
var lyr_Sousprefecturedesoubre_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sousprefecturedesoubre_1, 
                style: style_Sousprefecturedesoubre_1,
                popuplayertitle: 'Sous-prefecture de soubre',
                interactive: true,
                title: '<img src="styles/legend/Sousprefecturedesoubre_1.png" /> Sous-prefecture de soubre'
            });
var format_route_2 = new ol.format.GeoJSON();
var features_route_2 = format_route_2.readFeatures(json_route_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_route_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_route_2.addFeatures(features_route_2);
var lyr_route_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_route_2, 
                style: style_route_2,
                popuplayertitle: 'route',
                interactive: true,
                title: '<img src="styles/legend/route_2.png" /> route'
            });
var format_equipement_3 = new ol.format.GeoJSON();
var features_equipement_3 = format_equipement_3.readFeatures(json_equipement_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_equipement_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_equipement_3.addFeatures(features_equipement_3);
var lyr_equipement_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_equipement_3, 
                style: style_equipement_3,
                popuplayertitle: 'equipement',
                interactive: true,
                title: '<img src="styles/legend/equipement_3.png" /> equipement'
            });
var format_localite_4 = new ol.format.GeoJSON();
var features_localite_4 = format_localite_4.readFeatures(json_localite_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_localite_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_localite_4.addFeatures(features_localite_4);
var lyr_localite_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_localite_4, 
                style: style_localite_4,
                popuplayertitle: 'localite',
                interactive: true,
                title: '<img src="styles/legend/localite_4.png" /> localite'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Sousprefecturedesoubre_1.setVisible(true);lyr_route_2.setVisible(true);lyr_equipement_3.setVisible(true);lyr_localite_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Sousprefecturedesoubre_1,lyr_route_2,lyr_equipement_3,lyr_localite_4];
lyr_Sousprefecturedesoubre_1.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'ID_2': 'ID_2', 'NAME_2': 'NAME_2', 'ID_3': 'ID_3', 'NAME_3': 'NAME_3', 'TYPE_3': 'TYPE_3', 'ENGTYPE_3': 'ENGTYPE_3', 'pop': 'pop', 'ethnie': 'ethnie', 'sup': 'sup', 'MAJ': 'MAJ', });
lyr_route_2.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_equipement_3.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_localite_4.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'population': 'population', 'name': 'name', });
lyr_Sousprefecturedesoubre_1.set('fieldImages', {'ID_0': 'TextEdit', 'ISO': 'TextEdit', 'NAME_0': 'TextEdit', 'ID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'ID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'ID_3': 'TextEdit', 'NAME_3': 'TextEdit', 'TYPE_3': 'TextEdit', 'ENGTYPE_3': 'TextEdit', 'pop': 'TextEdit', 'ethnie': 'TextEdit', 'sup': 'TextEdit', 'MAJ': 'DateTime', });
lyr_route_2.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'oneway': 'TextEdit', 'maxspeed': 'Range', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', });
lyr_equipement_3.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', });
lyr_localite_4.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'population': 'TextEdit', 'name': 'TextEdit', });
lyr_Sousprefecturedesoubre_1.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'ID_1': 'no label', 'NAME_1': 'no label', 'ID_2': 'no label', 'NAME_2': 'no label', 'ID_3': 'no label', 'NAME_3': 'no label', 'TYPE_3': 'no label', 'ENGTYPE_3': 'no label', 'pop': 'no label', 'ethnie': 'no label', 'sup': 'no label', 'MAJ': 'no label', });
lyr_route_2.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', });
lyr_equipement_3.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', });
lyr_localite_4.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'population': 'no label', 'name': 'inline label - always visible', });
lyr_localite_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});