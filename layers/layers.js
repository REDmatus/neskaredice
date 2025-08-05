var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_10142parcely_kn_pshp_2 = new ol.format.GeoJSON();
var features_10142parcely_kn_pshp_2 = format_10142parcely_kn_pshp_2.readFeatures(json_10142parcely_kn_pshp_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10142parcely_kn_pshp_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10142parcely_kn_pshp_2.addFeatures(features_10142parcely_kn_pshp_2);
var lyr_10142parcely_kn_pshp_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10142parcely_kn_pshp_2, 
                style: style_10142parcely_kn_pshp_2,
                popuplayertitle: '10142 — parcely_kn_pshp',
                interactive: true,
                title: '<img src="styles/legend/10142parcely_kn_pshp_2.png" /> 10142 — parcely_kn_pshp'
            });
var format_10050parcely_kn_pshp_3 = new ol.format.GeoJSON();
var features_10050parcely_kn_pshp_3 = format_10050parcely_kn_pshp_3.readFeatures(json_10050parcely_kn_pshp_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10050parcely_kn_pshp_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10050parcely_kn_pshp_3.addFeatures(features_10050parcely_kn_pshp_3);
var lyr_10050parcely_kn_pshp_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10050parcely_kn_pshp_3, 
                style: style_10050parcely_kn_pshp_3,
                popuplayertitle: '10050 — parcely_kn_pshp',
                interactive: true,
                title: '<img src="styles/legend/10050parcely_kn_pshp_3.png" /> 10050 — parcely_kn_pshp'
            });
var format_10141parcely_kn_pshp_4 = new ol.format.GeoJSON();
var features_10141parcely_kn_pshp_4 = format_10141parcely_kn_pshp_4.readFeatures(json_10141parcely_kn_pshp_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10141parcely_kn_pshp_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10141parcely_kn_pshp_4.addFeatures(features_10141parcely_kn_pshp_4);
var lyr_10141parcely_kn_pshp_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10141parcely_kn_pshp_4, 
                style: style_10141parcely_kn_pshp_4,
                popuplayertitle: '10141 — parcely_kn_pshp',
                interactive: true,
                title: '<img src="styles/legend/10141parcely_kn_pshp_4.png" /> 10141 — parcely_kn_pshp'
            });
var format_10001parcely_kn_pshp_5 = new ol.format.GeoJSON();
var features_10001parcely_kn_pshp_5 = format_10001parcely_kn_pshp_5.readFeatures(json_10001parcely_kn_pshp_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10001parcely_kn_pshp_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10001parcely_kn_pshp_5.addFeatures(features_10001parcely_kn_pshp_5);
var lyr_10001parcely_kn_pshp_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10001parcely_kn_pshp_5, 
                style: style_10001parcely_kn_pshp_5,
                popuplayertitle: '10001 — parcely_kn_pshp',
                interactive: true,
                title: '<img src="styles/legend/10001parcely_kn_pshp_5.png" /> 10001 — parcely_kn_pshp'
            });
var format_10046parcely_kn_pshp_6 = new ol.format.GeoJSON();
var features_10046parcely_kn_pshp_6 = format_10046parcely_kn_pshp_6.readFeatures(json_10046parcely_kn_pshp_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10046parcely_kn_pshp_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10046parcely_kn_pshp_6.addFeatures(features_10046parcely_kn_pshp_6);
var lyr_10046parcely_kn_pshp_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10046parcely_kn_pshp_6, 
                style: style_10046parcely_kn_pshp_6,
                popuplayertitle: '10046 — parcely_kn_pshp',
                interactive: true,
                title: '<img src="styles/legend/10046parcely_kn_pshp_6.png" /> 10046 — parcely_kn_pshp'
            });
var format_3837parcely_kn_pshp_7 = new ol.format.GeoJSON();
var features_3837parcely_kn_pshp_7 = format_3837parcely_kn_pshp_7.readFeatures(json_3837parcely_kn_pshp_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_3837parcely_kn_pshp_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_3837parcely_kn_pshp_7.addFeatures(features_3837parcely_kn_pshp_7);
var lyr_3837parcely_kn_pshp_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_3837parcely_kn_pshp_7, 
                style: style_3837parcely_kn_pshp_7,
                popuplayertitle: '3837 — parcely_kn_pshp',
                interactive: true,
                title: '<img src="styles/legend/3837parcely_kn_pshp_7.png" /> 3837 — parcely_kn_pshp'
            });
var format_10073parcely_kn_pshp_8 = new ol.format.GeoJSON();
var features_10073parcely_kn_pshp_8 = format_10073parcely_kn_pshp_8.readFeatures(json_10073parcely_kn_pshp_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10073parcely_kn_pshp_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10073parcely_kn_pshp_8.addFeatures(features_10073parcely_kn_pshp_8);
var lyr_10073parcely_kn_pshp_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10073parcely_kn_pshp_8, 
                style: style_10073parcely_kn_pshp_8,
                popuplayertitle: '10073 — parcely_kn_pshp',
                interactive: true,
                title: '<img src="styles/legend/10073parcely_kn_pshp_8.png" /> 10073 — parcely_kn_pshp'
            });
var format_10063parcely_kn_pshp_9 = new ol.format.GeoJSON();
var features_10063parcely_kn_pshp_9 = format_10063parcely_kn_pshp_9.readFeatures(json_10063parcely_kn_pshp_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10063parcely_kn_pshp_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10063parcely_kn_pshp_9.addFeatures(features_10063parcely_kn_pshp_9);
var lyr_10063parcely_kn_pshp_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10063parcely_kn_pshp_9, 
                style: style_10063parcely_kn_pshp_9,
                popuplayertitle: '10063 — parcely_kn_pshp',
                interactive: true,
                title: '<img src="styles/legend/10063parcely_kn_pshp_9.png" /> 10063 — parcely_kn_pshp'
            });
var format_10058parcely_kn_pshp_10 = new ol.format.GeoJSON();
var features_10058parcely_kn_pshp_10 = format_10058parcely_kn_pshp_10.readFeatures(json_10058parcely_kn_pshp_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10058parcely_kn_pshp_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10058parcely_kn_pshp_10.addFeatures(features_10058parcely_kn_pshp_10);
var lyr_10058parcely_kn_pshp_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10058parcely_kn_pshp_10, 
                style: style_10058parcely_kn_pshp_10,
                popuplayertitle: '10058 — parcely_kn_pshp',
                interactive: true,
                title: '<img src="styles/legend/10058parcely_kn_pshp_10.png" /> 10058 — parcely_kn_pshp'
            });
var format_10170parcely_kn_pshp_11 = new ol.format.GeoJSON();
var features_10170parcely_kn_pshp_11 = format_10170parcely_kn_pshp_11.readFeatures(json_10170parcely_kn_pshp_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10170parcely_kn_pshp_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10170parcely_kn_pshp_11.addFeatures(features_10170parcely_kn_pshp_11);
var lyr_10170parcely_kn_pshp_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10170parcely_kn_pshp_11, 
                style: style_10170parcely_kn_pshp_11,
                popuplayertitle: '10170 — parcely_kn_pshp',
                interactive: true,
                title: '<img src="styles/legend/10170parcely_kn_pshp_11.png" /> 10170 — parcely_kn_pshp'
            });
var format_110kvexport_2_12 = new ol.format.GeoJSON();
var features_110kvexport_2_12 = format_110kvexport_2_12.readFeatures(json_110kvexport_2_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_110kvexport_2_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_110kvexport_2_12.addFeatures(features_110kvexport_2_12);
var lyr_110kvexport_2_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_110kvexport_2_12, 
                style: style_110kvexport_2_12,
                popuplayertitle: '110kv — export_2',
                interactive: true,
                title: '<img src="styles/legend/110kvexport_2_12.png" /> 110kv — export_2'
            });
var format_22kvexport_2_13 = new ol.format.GeoJSON();
var features_22kvexport_2_13 = format_22kvexport_2_13.readFeatures(json_22kvexport_2_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_22kvexport_2_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_22kvexport_2_13.addFeatures(features_22kvexport_2_13);
var lyr_22kvexport_2_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_22kvexport_2_13, 
                style: style_22kvexport_2_13,
                popuplayertitle: '22kv — export_2',
                interactive: true,
                title: '<img src="styles/legend/22kvexport_2_13.png" /> 22kv — export_2'
            });
var format_Sloupy_14 = new ol.format.GeoJSON();
var features_Sloupy_14 = format_Sloupy_14.readFeatures(json_Sloupy_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sloupy_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sloupy_14.addFeatures(features_Sloupy_14);
var lyr_Sloupy_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sloupy_14, 
                style: style_Sloupy_14,
                popuplayertitle: 'Sloupy',
                interactive: true,
                title: '<img src="styles/legend/Sloupy_14.png" /> Sloupy'
            });
var format_vtl_15 = new ol.format.GeoJSON();
var features_vtl_15 = format_vtl_15.readFeatures(json_vtl_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vtl_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vtl_15.addFeatures(features_vtl_15);
var lyr_vtl_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vtl_15, 
                style: style_vtl_15,
                popuplayertitle: 'vtl',
                interactive: true,
                title: '<img src="styles/legend/vtl_15.png" /> vtl'
            });
var format_pripojka_16 = new ol.format.GeoJSON();
var features_pripojka_16 = format_pripojka_16.readFeatures(json_pripojka_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pripojka_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pripojka_16.addFeatures(features_pripojka_16);
var lyr_pripojka_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pripojka_16, 
                style: style_pripojka_16,
                popuplayertitle: 'pripojka',
                interactive: true,
                title: '<img src="styles/legend/pripojka_16.png" /> pripojka'
            });
var format_bodpripojeni_17 = new ol.format.GeoJSON();
var features_bodpripojeni_17 = format_bodpripojeni_17.readFeatures(json_bodpripojeni_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bodpripojeni_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bodpripojeni_17.addFeatures(features_bodpripojeni_17);
var lyr_bodpripojeni_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bodpripojeni_17, 
                style: style_bodpripojeni_17,
                popuplayertitle: 'bod pripojeni',
                interactive: true,
                title: '<img src="styles/legend/bodpripojeni_17.png" /> bod pripojeni'
            });
var group_pripojka = new ol.layer.Group({
                                layers: [lyr_pripojka_16,lyr_bodpripojeni_17,],
                                fold: 'open',
                                title: 'pripojka'});
var group_site = new ol.layer.Group({
                                layers: [lyr_110kvexport_2_12,lyr_22kvexport_2_13,lyr_Sloupy_14,lyr_vtl_15,],
                                fold: 'close',
                                title: 'site'});
var group_LV = new ol.layer.Group({
                                layers: [lyr_10142parcely_kn_pshp_2,lyr_10050parcely_kn_pshp_3,lyr_10141parcely_kn_pshp_4,lyr_10001parcely_kn_pshp_5,lyr_10046parcely_kn_pshp_6,lyr_3837parcely_kn_pshp_7,lyr_10073parcely_kn_pshp_8,lyr_10063parcely_kn_pshp_9,lyr_10058parcely_kn_pshp_10,lyr_10170parcely_kn_pshp_11,],
                                fold: 'open',
                                title: 'LV'});
var group_677922 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '677922'});

lyr_GoogleSatellite_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_10142parcely_kn_pshp_2.setVisible(true);lyr_10050parcely_kn_pshp_3.setVisible(true);lyr_10141parcely_kn_pshp_4.setVisible(true);lyr_10001parcely_kn_pshp_5.setVisible(true);lyr_10046parcely_kn_pshp_6.setVisible(true);lyr_3837parcely_kn_pshp_7.setVisible(true);lyr_10073parcely_kn_pshp_8.setVisible(true);lyr_10063parcely_kn_pshp_9.setVisible(true);lyr_10058parcely_kn_pshp_10.setVisible(true);lyr_10170parcely_kn_pshp_11.setVisible(true);lyr_110kvexport_2_12.setVisible(true);lyr_22kvexport_2_13.setVisible(true);lyr_Sloupy_14.setVisible(true);lyr_vtl_15.setVisible(true);lyr_pripojka_16.setVisible(true);lyr_bodpripojeni_17.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_OSMStandard_1,group_LV,group_site,group_pripojka];
lyr_10142parcely_kn_pshp_2.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', 'OBEC_KOD': 'OBEC_KOD', 'majitel': 'majitel', });
lyr_10050parcely_kn_pshp_3.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', 'OBEC_KOD': 'OBEC_KOD', 'majitel': 'majitel', });
lyr_10141parcely_kn_pshp_4.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', 'OBEC_KOD': 'OBEC_KOD', 'majitel': 'majitel', });
lyr_10001parcely_kn_pshp_5.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', 'OBEC_KOD': 'OBEC_KOD', 'majitel': 'majitel', });
lyr_10046parcely_kn_pshp_6.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', 'OBEC_KOD': 'OBEC_KOD', 'majitel': 'majitel', });
lyr_3837parcely_kn_pshp_7.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', 'OBEC_KOD': 'OBEC_KOD', 'majitel': 'majitel', });
lyr_10073parcely_kn_pshp_8.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', 'OBEC_KOD': 'OBEC_KOD', 'majitel': 'majitel', });
lyr_10063parcely_kn_pshp_9.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', 'OBEC_KOD': 'OBEC_KOD', 'majitel': 'majitel', });
lyr_10058parcely_kn_pshp_10.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', 'OBEC_KOD': 'OBEC_KOD', 'majitel': 'majitel', });
lyr_10170parcely_kn_pshp_11.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', 'OBEC_KOD': 'OBEC_KOD', 'majitel': 'majitel', });
lyr_110kvexport_2_12.set('fieldAliases', {'fid': 'fid', 'id': 'id', '@id': '@id', 'cables': 'cables', 'circuits': 'circuits', 'frequency': 'frequency', 'layer': 'layer', 'line': 'line', 'line:colour': 'line:colour', 'line_attachment': 'line_attachment', 'location:transition': 'location:transition', 'material': 'material', 'operator': 'operator', 'operator:wikidata': 'operator:wikidata', 'pole': 'pole', 'power': 'power', 'ref': 'ref', 'source': 'source', 'switch': 'switch', 'transformer': 'transformer', 'voltage': 'voltage', 'voltage:primary': 'voltage:primary', 'voltage:secondary': 'voltage:secondary', 'wires': 'wires', });
lyr_22kvexport_2_13.set('fieldAliases', {'fid': 'fid', 'id': 'id', '@id': '@id', 'cables': 'cables', 'circuits': 'circuits', 'frequency': 'frequency', 'layer': 'layer', 'line': 'line', 'line:colour': 'line:colour', 'line_attachment': 'line_attachment', 'location:transition': 'location:transition', 'material': 'material', 'operator': 'operator', 'operator:wikidata': 'operator:wikidata', 'pole': 'pole', 'power': 'power', 'ref': 'ref', 'source': 'source', 'switch': 'switch', 'transformer': 'transformer', 'voltage': 'voltage', 'voltage:primary': 'voltage:primary', 'voltage:secondary': 'voltage:secondary', 'wires': 'wires', });
lyr_Sloupy_14.set('fieldAliases', {'id': 'id', '@id': '@id', 'cables': 'cables', 'circuits': 'circuits', 'frequency': 'frequency', 'layer': 'layer', 'line': 'line', 'line:colour': 'line:colour', 'line_attachment': 'line_attachment', 'location:transition': 'location:transition', 'material': 'material', 'operator': 'operator', 'operator:wikidata': 'operator:wikidata', 'pole': 'pole', 'power': 'power', 'ref': 'ref', 'source': 'source', 'switch': 'switch', 'transformer': 'transformer', 'voltage': 'voltage', 'voltage:primary': 'voltage:primary', 'voltage:secondary': 'voltage:secondary', 'wires': 'wires', });
lyr_vtl_15.set('fieldAliases', {'id': 'id', });
lyr_pripojka_16.set('fieldAliases', {'id': 'id', });
lyr_bodpripojeni_17.set('fieldAliases', {'id': 'id', });
lyr_10142parcely_kn_pshp_2.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ID_2': 'TextEdit', 'TYPPPD_KOD': 'TextEdit', 'KATUZE_KOD': 'Range', 'OBEC_KOD': 'Range', 'majitel': 'TextEdit', });
lyr_10050parcely_kn_pshp_3.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ID_2': 'TextEdit', 'TYPPPD_KOD': 'TextEdit', 'KATUZE_KOD': 'Range', 'OBEC_KOD': 'Range', 'majitel': 'TextEdit', });
lyr_10141parcely_kn_pshp_4.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ID_2': 'TextEdit', 'TYPPPD_KOD': 'TextEdit', 'KATUZE_KOD': 'Range', 'OBEC_KOD': 'Range', 'majitel': 'TextEdit', });
lyr_10001parcely_kn_pshp_5.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ID_2': 'TextEdit', 'TYPPPD_KOD': 'TextEdit', 'KATUZE_KOD': 'Range', 'OBEC_KOD': 'Range', 'majitel': 'TextEdit', });
lyr_10046parcely_kn_pshp_6.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ID_2': 'TextEdit', 'TYPPPD_KOD': 'TextEdit', 'KATUZE_KOD': 'Range', 'OBEC_KOD': 'Range', 'majitel': 'TextEdit', });
lyr_3837parcely_kn_pshp_7.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ID_2': 'TextEdit', 'TYPPPD_KOD': 'TextEdit', 'KATUZE_KOD': 'Range', 'OBEC_KOD': 'Range', 'majitel': 'TextEdit', });
lyr_10073parcely_kn_pshp_8.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ID_2': 'TextEdit', 'TYPPPD_KOD': 'TextEdit', 'KATUZE_KOD': 'Range', 'OBEC_KOD': 'Range', 'majitel': 'TextEdit', });
lyr_10063parcely_kn_pshp_9.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ID_2': 'TextEdit', 'TYPPPD_KOD': 'TextEdit', 'KATUZE_KOD': 'Range', 'OBEC_KOD': 'Range', 'majitel': 'TextEdit', });
lyr_10058parcely_kn_pshp_10.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ID_2': 'TextEdit', 'TYPPPD_KOD': 'TextEdit', 'KATUZE_KOD': 'Range', 'OBEC_KOD': 'Range', 'majitel': 'TextEdit', });
lyr_10170parcely_kn_pshp_11.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ID_2': 'TextEdit', 'TYPPPD_KOD': 'TextEdit', 'KATUZE_KOD': 'Range', 'OBEC_KOD': 'Range', 'majitel': 'TextEdit', });
lyr_110kvexport_2_12.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', '@id': 'TextEdit', 'cables': 'TextEdit', 'circuits': 'TextEdit', 'frequency': 'TextEdit', 'layer': 'TextEdit', 'line': 'TextEdit', 'line:colour': 'TextEdit', 'line_attachment': 'TextEdit', 'location:transition': 'TextEdit', 'material': 'TextEdit', 'operator': 'TextEdit', 'operator:wikidata': 'TextEdit', 'pole': 'TextEdit', 'power': 'TextEdit', 'ref': 'TextEdit', 'source': 'TextEdit', 'switch': 'TextEdit', 'transformer': 'TextEdit', 'voltage': 'TextEdit', 'voltage:primary': 'TextEdit', 'voltage:secondary': 'TextEdit', 'wires': 'TextEdit', });
lyr_22kvexport_2_13.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', '@id': 'TextEdit', 'cables': 'TextEdit', 'circuits': 'TextEdit', 'frequency': 'TextEdit', 'layer': 'TextEdit', 'line': 'TextEdit', 'line:colour': 'TextEdit', 'line_attachment': 'TextEdit', 'location:transition': 'TextEdit', 'material': 'TextEdit', 'operator': 'TextEdit', 'operator:wikidata': 'TextEdit', 'pole': 'TextEdit', 'power': 'TextEdit', 'ref': 'TextEdit', 'source': 'TextEdit', 'switch': 'TextEdit', 'transformer': 'TextEdit', 'voltage': 'TextEdit', 'voltage:primary': 'TextEdit', 'voltage:secondary': 'TextEdit', 'wires': 'TextEdit', });
lyr_Sloupy_14.set('fieldImages', {'id': 'TextEdit', '@id': 'TextEdit', 'cables': 'TextEdit', 'circuits': 'TextEdit', 'frequency': 'TextEdit', 'layer': 'TextEdit', 'line': 'TextEdit', 'line:colour': 'TextEdit', 'line_attachment': 'TextEdit', 'location:transition': 'TextEdit', 'material': 'TextEdit', 'operator': 'TextEdit', 'operator:wikidata': 'TextEdit', 'pole': 'TextEdit', 'power': 'TextEdit', 'ref': 'TextEdit', 'source': 'TextEdit', 'switch': 'TextEdit', 'transformer': 'TextEdit', 'voltage': 'TextEdit', 'voltage:primary': 'TextEdit', 'voltage:secondary': 'TextEdit', 'wires': 'TextEdit', });
lyr_vtl_15.set('fieldImages', {'id': 'TextEdit', });
lyr_pripojka_16.set('fieldImages', {'id': 'TextEdit', });
lyr_bodpripojeni_17.set('fieldImages', {'id': 'TextEdit', });
lyr_10142parcely_kn_pshp_2.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', 'OBEC_KOD': 'no label', 'majitel': 'no label', });
lyr_10050parcely_kn_pshp_3.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', 'OBEC_KOD': 'no label', 'majitel': 'no label', });
lyr_10141parcely_kn_pshp_4.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', 'OBEC_KOD': 'no label', 'majitel': 'no label', });
lyr_10001parcely_kn_pshp_5.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', 'OBEC_KOD': 'no label', 'majitel': 'no label', });
lyr_10046parcely_kn_pshp_6.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', 'OBEC_KOD': 'no label', 'majitel': 'no label', });
lyr_3837parcely_kn_pshp_7.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', 'OBEC_KOD': 'no label', 'majitel': 'no label', });
lyr_10073parcely_kn_pshp_8.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', 'OBEC_KOD': 'no label', 'majitel': 'no label', });
lyr_10063parcely_kn_pshp_9.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', 'OBEC_KOD': 'no label', 'majitel': 'no label', });
lyr_10058parcely_kn_pshp_10.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', 'OBEC_KOD': 'no label', 'majitel': 'no label', });
lyr_10170parcely_kn_pshp_11.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', 'OBEC_KOD': 'no label', 'majitel': 'no label', });
lyr_110kvexport_2_12.set('fieldLabels', {'fid': 'no label', 'id': 'no label', '@id': 'no label', 'cables': 'no label', 'circuits': 'no label', 'frequency': 'no label', 'layer': 'no label', 'line': 'no label', 'line:colour': 'no label', 'line_attachment': 'no label', 'location:transition': 'no label', 'material': 'no label', 'operator': 'no label', 'operator:wikidata': 'no label', 'pole': 'no label', 'power': 'no label', 'ref': 'no label', 'source': 'no label', 'switch': 'no label', 'transformer': 'no label', 'voltage': 'no label', 'voltage:primary': 'no label', 'voltage:secondary': 'no label', 'wires': 'no label', });
lyr_22kvexport_2_13.set('fieldLabels', {'fid': 'no label', 'id': 'no label', '@id': 'no label', 'cables': 'no label', 'circuits': 'no label', 'frequency': 'no label', 'layer': 'no label', 'line': 'no label', 'line:colour': 'no label', 'line_attachment': 'no label', 'location:transition': 'no label', 'material': 'no label', 'operator': 'no label', 'operator:wikidata': 'no label', 'pole': 'no label', 'power': 'no label', 'ref': 'no label', 'source': 'no label', 'switch': 'no label', 'transformer': 'no label', 'voltage': 'no label', 'voltage:primary': 'no label', 'voltage:secondary': 'no label', 'wires': 'no label', });
lyr_Sloupy_14.set('fieldLabels', {'id': 'no label', '@id': 'no label', 'cables': 'no label', 'circuits': 'no label', 'frequency': 'no label', 'layer': 'no label', 'line': 'no label', 'line:colour': 'no label', 'line_attachment': 'no label', 'location:transition': 'no label', 'material': 'no label', 'operator': 'no label', 'operator:wikidata': 'no label', 'pole': 'no label', 'power': 'no label', 'ref': 'no label', 'source': 'no label', 'switch': 'no label', 'transformer': 'no label', 'voltage': 'no label', 'voltage:primary': 'no label', 'voltage:secondary': 'no label', 'wires': 'no label', });
lyr_vtl_15.set('fieldLabels', {'id': 'no label', });
lyr_pripojka_16.set('fieldLabels', {'id': 'no label', });
lyr_bodpripojeni_17.set('fieldLabels', {'id': 'no label', });
lyr_bodpripojeni_17.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});