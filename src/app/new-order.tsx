import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackHeader } from '@/components/app-header';
import { FormError } from '@/components/form-error';
import { PrimaryButton } from '@/components/primary-button';
import { SelectField } from '@/components/select-field';
import { TextField } from '@/components/text-field';
import { useData } from '@/data/data-provider';
import type { Priority } from '@/data/types';
import { priorityLabels } from '@/data/types';
import { parseBrDate } from '@/lib/format';
import { useTheme } from '@/theme/theme-provider';
import { fonts, radius, spacing } from '@/theme/tokens';

type FieldErrors = {
  title?: string;
  asset?: string;
  description?: string;
  dueDate?: string;
};

const PRIORITIES: { value: Priority; icon: keyof typeof Ionicons.glyphMap }[] = [
  { value: 'low', icon: 'arrow-down-outline' },
  { value: 'medium', icon: 'remove-outline' },
  { value: 'high', icon: 'arrow-up-outline' },
];

export default function NewOrderScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { assets, addOrder } = useData();
  const params = useLocalSearchParams<{ assetId?: string }>();

  const [title, setTitle] = useState('');
  const [assetId, setAssetId] = useState<string | null>(params.assetId ?? null);
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [responsible, setResponsible] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState(false);

  const asset = assets.find((item) => String(item.id) === assetId);

  useEffect(() => {
    if (!success) return;
    const timeout = setTimeout(() => router.replace('/orders'), 1600);
    return () => clearTimeout(timeout);
  }, [success]);

  function validate() {
    const next: FieldErrors = {};

    if (!title.trim()) {
      next.title = 'Informe um título para a ordem.';
    } else if (title.trim().length < 4) {
      next.title = 'O título deve ter pelo menos 4 caracteres.';
    }

    if (!assetId) {
      next.asset = 'Selecione o ativo relacionado.';
    }

    if (!description.trim()) {
      next.description = 'Descreva o problema ou serviço solicitado.';
    } else if (description.trim().length < 10) {
      next.description = 'A descrição deve ter pelo menos 10 caracteres.';
    }

    if (dueDate.trim() && !parseBrDate(dueDate)) {
      next.dueDate = 'Use o formato DD/MM/AAAA.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleCreate() {
    setFormError('');
    if (!validate()) return;

    if (!assetId) return;

    addOrder({
      title,
      assetId: Number(assetId),
      description,
      priority,
      responsible,
      dueDate: dueDate.trim() ? parseBrDate(dueDate) : null,
    });

    setSuccess(true);
  }

  if (success) {
    return (
      <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: colors.page }]}>
        <BackHeader title="Nova ordem" onBack={() => router.replace('/orders')} />

        <View style={styles.success} accessibilityLiveRegion="polite">
          <View style={[styles.successIcon, { backgroundColor: colors.successSoft }]}>
            <Ionicons name="checkmark-circle" size={38} color={colors.successText} />
          </View>
          <Text style={[styles.successTitle, { color: colors.text }]}>Ordem criada</Text>
          <Text style={[styles.successText, { color: colors.textMuted }]}>
            A ordem foi registrada e já aparece na lista de ordens de serviço.
          </Text>
          <PrimaryButton
            label="Ver ordens"
            onPress={() => router.replace('/orders')}
            style={styles.successButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: colors.page }]}>
      <BackHeader title="Nova ordem" onBack={() => router.back()} />

      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Math.max(insets.bottom, spacing.xxl) },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <Text style={[styles.title, { color: colors.text }]}>Nova ordem</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            Cadastre uma atividade de manutenção com os dados essenciais.
          </Text>

          <View style={styles.form}>
            <TextField
              label="Título da ordem"
              placeholder="Ex.: Inspeção preventiva"
              value={title}
              onChangeText={(value) => {
                setTitle(value);
                if (errors.title) setErrors((current) => ({ ...current, title: undefined }));
              }}
              error={errors.title}
              returnKeyType="next"
              maxLength={80}
            />

            <SelectField
              label="Ativo"
              value={assetId}
              placeholder="Selecione um ativo"
              options={assets.map((item) => ({
                value: String(item.id),
                label: item.name,
                description: `${item.code} · ${item.sector} · ${item.location}`,
              }))}
              onSelect={(value) => {
                setAssetId(value);
                if (errors.asset) setErrors((current) => ({ ...current, asset: undefined }));
              }}
              error={errors.asset}
            />

            <TextField
              label="Local"
              value={asset ? `${asset.sector} · ${asset.location}` : ''}
              placeholder="Preenchido pelo ativo selecionado"
              editable={false}
            />

            <View>
              <TextField
                label="Descrição"
                placeholder="Descreva o problema ou serviço solicitado"
                value={description}
                onChangeText={(value) => {
                  setDescription(value);
                  if (errors.description) {
                    setErrors((current) => ({ ...current, description: undefined }));
                  }
                }}
                error={errors.description}
                multiline
                maxLength={250}
              />
              <Text style={[styles.counter, { color: colors.textMuted }]}>
                {description.length}/250
              </Text>
            </View>

            <View style={styles.priorityGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Prioridade</Text>
              <View style={styles.priorityRow} accessibilityRole="radiogroup">
                {PRIORITIES.map((item) => {
                  const isActive = priority === item.value;
                  const tone =
                    item.value === 'high'
                      ? 'danger'
                      : item.value === 'medium'
                        ? 'warning'
                        : 'success';
                  const background = isActive
                    ? colors[`${tone}Soft` as const]
                    : colors.surfaceRaised;
                  const foreground = isActive
                    ? colors[`${tone}Text` as const]
                    : colors.textMuted;
                  const border = isActive
                    ? colors[`${tone}Text` as const]
                    : colors.border;

                  return (
                    <Pressable
                      key={item.value}
                      onPress={() => setPriority(item.value)}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: isActive }}
                      aria-checked={isActive}
                      accessibilityLabel={`Prioridade ${priorityLabels[item.value]}`}
                      style={({ pressed }) => [
                        styles.priorityChip,
                        { backgroundColor: background, borderColor: border },
                        pressed && styles.pressed,
                      ]}>
                      <Ionicons name={item.icon} size={16} color={foreground} />
                      <Text style={[styles.priorityLabel, { color: foreground }]}>
                        {priorityLabels[item.value]}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <TextField
              label="Responsável"
              placeholder="Ex.: Carlos Menezes"
              value={responsible}
              onChangeText={setResponsible}
              autoCapitalize="words"
              returnKeyType="next"
            />

            <TextField
              label="Prazo"
              placeholder="DD/MM/AAAA"
              value={dueDate}
              onChangeText={(value) => {
                setDueDate(value);
                if (errors.dueDate) {
                  setErrors((current) => ({ ...current, dueDate: undefined }));
                }
              }}
              error={errors.dueDate}
              keyboardType="numbers-and-punctuation"
              returnKeyType="done"
              onSubmitEditing={handleCreate}
            />

            <FormError message={formError} />

            <PrimaryButton label="Criar ordem" icon="add" onPress={handleCreate} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  content: {
    padding: spacing.lg,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 20,
    marginTop: spacing.xs,
  },
  form: { gap: spacing.lg, marginTop: spacing.xl },
  counter: {
    fontFamily: fonts.body,
    fontSize: 11,
    textAlign: 'right',
    marginTop: spacing.xs,
  },
  priorityGroup: { gap: spacing.sm - 2 },
  label: { fontFamily: fonts.semibold, fontSize: 14 },
  priorityRow: { flexDirection: 'row', gap: spacing.sm },
  priorityChip: {
    flex: 1,
    minHeight: 46,
    borderWidth: 1,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  priorityLabel: { fontFamily: fonts.semibold, fontSize: 12.5 },
  pressed: { opacity: 0.7 },
  success: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    gap: spacing.sm,
  },
  successIcon: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  successTitle: { fontFamily: fonts.heading, fontSize: 22 },
  successText: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 280,
  },
  successButton: { alignSelf: 'stretch', marginTop: spacing.xl },
});
