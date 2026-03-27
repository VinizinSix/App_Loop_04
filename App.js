import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';

export default function App() {

  const menu = [
    { nome: 'Compromisso', icone: '⏱️' },
    { nome: 'Viagens', icone: '✈️' },
    { nome: 'Senhas', icone: '🔒' },
    { nome: 'Avisos', icone: '💡' },
    { nome: 'Atualizações', icone: '🔄' },
  ];
  const pessoas = [
    { nome: 'Amy Farha', cargo: 'Vice President', foto: 'https://randomuser.me/api/portraits/women/1.jpg' },
    { nome: 'Chris Jackson', cargo: 'Vice Chairman', foto: 'https://randomuser.me/api/portraits/men/2.jpg' },
    { nome: 'Amanda Martin', cargo: 'CEO', foto: 'https://randomuser.me/api/portraits/women/3.jpg' },
    { nome: 'Christy Thomas', cargo: 'Lead Developer', foto: 'https://randomuser.me/api/portraits/women/4.jpg' },
    { nome: 'Melissa Jones', cargo: 'CTO', foto: 'https://randomuser.me/api/portraits/women/5.jpg' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#f2f2f2' }}>
      <View style={{ padding: 20, alignItems: 'center', backgroundColor: '#eaeaea'
      }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
          Navegação Principal
        </Text>
      </View>
      <ScrollView>
        {menu.map((item, index) => (
          <TouchableOpacity key={index} style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 15, 
            borderBottomWidth: 1, borderColor: '#ddd', backgroundColor: '#fff'
          }}>
            <Text style={{ fontSize: 16 }}>
              {item.icone}  {item.nome}
            </Text>
            <Text>{'Mais'}</Text>
          </TouchableOpacity>
        ))}
        {pessoas.map((p, index) => (
          <TouchableOpacity key={index} style={{ flexDirection: 'row', alignItems: 'center', padding: 15,
            borderBottomWidth: 1, borderColor: '#ddd', backgroundColor: '#fff'
          }}>
            <Image
              source={{ uri: p.foto }}
                style={{ width: 50, height: 50, borderRadius: 25, marginRight: 15
              }}
            />
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: 'bold' }}>{p.nome}</Text>
              <Text style={{ color: 'gray' }}>{p.cargo}</Text>
            </View>
            <Text>{'Ver Mais'}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', padding: 15,
        backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#ddd'
      }}>
        <Text>⏱️</Text>
        <Text>💻</Text>
        <Text>📋</Text>
        <Text>💲</Text>
        <Text style={{ color: 'blue' }}>☰</Text>

      </View>

    </View>
  );
}