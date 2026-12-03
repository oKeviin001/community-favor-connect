export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      account_deletion_requests: {
        Row: {
          atendido_em: string | null
          criado_em: string
          id: string
          motivo: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          atendido_em?: string | null
          criado_em?: string
          id?: string
          motivo?: string | null
          status?: string
          user_id: string
        }
        Update: {
          atendido_em?: string | null
          criado_em?: string
          id?: string
          motivo?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_deletion_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_audit_log: {
        Row: {
          acao: string
          alvo_id: string | null
          alvo_tipo: string | null
          autor_id: string | null
          autor_nome: string | null
          criado_em: string
          detalhes: NonNullable<Json>
          id: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          alvo_id?: string | null
          alvo_tipo?: string | null
          autor_id?: string | null
          autor_nome?: string | null
          criado_em?: string
          detalhes?: NonNullable<Json>
          id?: string
        }
        Update: {
          acao?: string
          alvo_id?: string | null
          alvo_tipo?: string | null
          autor_id?: string | null
          autor_nome?: string | null
          criado_em?: string
          detalhes?: NonNullable<Json>
          id?: string
        }
        Relationships: []
      }
      announcements: {
        Row: {
          ativo: boolean
          atualizado_em: string
          criado_em: string
          criado_por: string | null
          id: string
          mensagem: string
          publico: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          atualizado_em?: string
          criado_em?: string
          criado_por?: string | null
          id?: string
          mensagem: string
          publico?: string
          titulo: string
        }
        Update: {
          ativo?: boolean
          atualizado_em?: string
          criado_em?: string
          criado_por?: string | null
          id?: string
          mensagem?: string
          publico?: string
          titulo?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          atualizado_em: string
          chave: string
          criado_em: string
          valor: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          chave: string
          criado_em?: string
          valor?: NonNullable<Json>
        }
        Update: {
          atualizado_em?: string
          chave?: string
          criado_em?: string
          valor?: NonNullable<Json>
        }
        Relationships: []
      }
      content_blocks: {
        Row: {
          atualizado_em: string
          atualizado_por: string | null
          chave: string
          corpo: string
          criado_em: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          atualizado_por?: string | null
          chave: string
          corpo?: string
          criado_em?: string
          titulo: string
        }
        Update: {
          atualizado_em?: string
          atualizado_por?: string | null
          chave?: string
          corpo?: string
          criado_em?: string
          titulo?: string
        }
        Relationships: []
      }
      courier_application_events: {
        Row: {
          application_id: string
          autor_id: string | null
          criado_em: string
          id: string
          nota: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          autor_id?: string | null
          criado_em?: string
          id?: string
          nota?: string | null
          status: string
        }
        Update: {
          application_id?: string
          autor_id?: string | null
          criado_em?: string
          id?: string
          nota?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_application_events_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "courier_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_applications: {
        Row: {
          analisado_em: string | null
          analisado_por: string | null
          analise_observacao: string | null
          atualizado_em: string
          bairro: string | null
          cep: string | null
          cidade: string | null
          complemento: string | null
          comprovante_residencia_url: string | null
          cpf: string
          criado_em: string
          data_nascimento: string | null
          dias_semana: string[]
          doc_frente_url: string | null
          doc_selfie_url: string | null
          email: string | null
          endereco: string | null
          estado: string | null
          horarios: string[]
          id: string
          info_adicional: string | null
          ja_trabalhou_entregas: boolean | null
          motivo: string | null
          nome_completo: string
          numero: string | null
          observacoes: string | null
          possui_bag: boolean | null
          possui_documento: boolean | null
          possui_smartphone: boolean | null
          regiao_atuacao: string | null
          status: string
          telefone: string
          transporte: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analisado_em?: string | null
          analisado_por?: string | null
          analise_observacao?: string | null
          atualizado_em?: string
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          complemento?: string | null
          comprovante_residencia_url?: string | null
          cpf: string
          criado_em?: string
          data_nascimento?: string | null
          dias_semana?: string[]
          doc_frente_url?: string | null
          doc_selfie_url?: string | null
          email?: string | null
          endereco?: string | null
          estado?: string | null
          horarios?: string[]
          id?: string
          info_adicional?: string | null
          ja_trabalhou_entregas?: boolean | null
          motivo?: string | null
          nome_completo: string
          numero?: string | null
          observacoes?: string | null
          possui_bag?: boolean | null
          possui_documento?: boolean | null
          possui_smartphone?: boolean | null
          regiao_atuacao?: string | null
          status?: string
          telefone: string
          transporte?: string
          user_id: string
        }
        Update: {
          analisado_em?: string | null
          analisado_por?: string | null
          analise_observacao?: string | null
          atualizado_em?: string
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          complemento?: string | null
          comprovante_residencia_url?: string | null
          cpf?: string
          criado_em?: string
          data_nascimento?: string | null
          dias_semana?: string[]
          doc_frente_url?: string | null
          doc_selfie_url?: string | null
          email?: string | null
          endereco?: string | null
          estado?: string | null
          horarios?: string[]
          id?: string
          info_adicional?: string | null
          ja_trabalhou_entregas?: boolean | null
          motivo?: string | null
          nome_completo?: string
          numero?: string | null
          observacoes?: string | null
          possui_bag?: boolean | null
          possui_documento?: boolean | null
          possui_smartphone?: boolean | null
          regiao_atuacao?: string | null
          status?: string
          telefone?: string
          transporte?: string
          user_id?: string
        }
        Relationships: []
      }
      disputes: {
        Row: {
          aberto_por: string
          atualizado_em: string
          criado_em: string
          descricao: string | null
          id: string
          motivo: string
          order_id: string
          resposta_admin: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          aberto_por: string
          atualizado_em?: string
          criado_em?: string
          descricao?: string | null
          id?: string
          motivo: string
          order_id: string
          resposta_admin?: string | null
          status?: string
        }
        Update: {
          aberto_por?: string
          atualizado_em?: string
          criado_em?: string
          descricao?: string | null
          id?: string
          motivo?: string
          order_id?: string
          resposta_admin?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "disputes_aberto_por_fkey"
            columns: ["aberto_por"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disputes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      kevin_app_identity: {
        Row: {
          app_nome: string
          app_slug: string
          app_uuid: string
          base_url: string | null
          criado_em: string
          id: string
          versao: string
        }
        ComputedFields: never
        Insert: {
          app_nome: string
          app_slug: string
          app_uuid?: string
          base_url?: string | null
          criado_em?: string
          id?: string
          versao?: string
        }
        Update: {
          app_nome?: string
          app_slug?: string
          app_uuid?: string
          base_url?: string | null
          criado_em?: string
          id?: string
          versao?: string
        }
        Relationships: []
      }
      kevin_backups: {
        Row: {
          conteudo: NonNullable<Json>
          criado_em: string
          id: string
          itens: NonNullable<Json>
          origem: string
          registros: number
          status: string
          tamanho_bytes: number
        }
        ComputedFields: never
        Insert: {
          conteudo: NonNullable<Json>
          criado_em?: string
          id?: string
          itens?: NonNullable<Json>
          origem: string
          registros?: number
          status?: string
          tamanho_bytes?: number
        }
        Update: {
          conteudo?: NonNullable<Json>
          criado_em?: string
          id?: string
          itens?: NonNullable<Json>
          origem?: string
          registros?: number
          status?: string
          tamanho_bytes?: number
        }
        Relationships: []
      }
      kevin_connections: {
        Row: {
          conectado_em: string
          direcao: string
          estrutura: Json | null
          id: string
          manifesto: Json | null
          permissoes: NonNullable<Json>
          remote_base_url: string | null
          remote_nome: string
          remote_slug: string | null
          remote_uuid: string
          remote_versao: string | null
          status: string
          token_entrada: string | null
          token_saida: string | null
          ultima_sync: string | null
          ultimo_erro: string | null
        }
        ComputedFields: never
        Insert: {
          conectado_em?: string
          direcao?: string
          estrutura?: Json | null
          id?: string
          manifesto?: Json | null
          permissoes?: NonNullable<Json>
          remote_base_url?: string | null
          remote_nome: string
          remote_slug?: string | null
          remote_uuid: string
          remote_versao?: string | null
          status?: string
          token_entrada?: string | null
          token_saida?: string | null
          ultima_sync?: string | null
          ultimo_erro?: string | null
        }
        Update: {
          conectado_em?: string
          direcao?: string
          estrutura?: Json | null
          id?: string
          manifesto?: Json | null
          permissoes?: NonNullable<Json>
          remote_base_url?: string | null
          remote_nome?: string
          remote_slug?: string | null
          remote_uuid?: string
          remote_versao?: string | null
          status?: string
          token_entrada?: string | null
          token_saida?: string | null
          ultima_sync?: string | null
          ultimo_erro?: string | null
        }
        Relationships: []
      }
      kevin_inbox: {
        Row: {
          conexao_id: string | null
          id: string
          origem: string
          payload: NonNullable<Json>
          recebido_em: string
          remote_id: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          conexao_id?: string | null
          id?: string
          origem: string
          payload: NonNullable<Json>
          recebido_em?: string
          remote_id: string
          tipo: string
        }
        Update: {
          conexao_id?: string | null
          id?: string
          origem?: string
          payload?: NonNullable<Json>
          recebido_em?: string
          remote_id?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "kevin_inbox_conexao_id_fkey"
            columns: ["conexao_id"]
            isOneToOne: false
            referencedRelation: "kevin_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      kevin_pairing_codes: {
        Row: {
          codigo: string
          criado_em: string
          criado_por: string | null
          expira_em: string
          id: string
          permissoes: NonNullable<Json>
          status: string
          token_emitido: string | null
          usado_em: string | null
          usado_por_nome: string | null
          usado_por_uuid: string | null
        }
        ComputedFields: never
        Insert: {
          codigo: string
          criado_em?: string
          criado_por?: string | null
          expira_em: string
          id?: string
          permissoes?: NonNullable<Json>
          status?: string
          token_emitido?: string | null
          usado_em?: string | null
          usado_por_nome?: string | null
          usado_por_uuid?: string | null
        }
        Update: {
          codigo?: string
          criado_em?: string
          criado_por?: string | null
          expira_em?: string
          id?: string
          permissoes?: NonNullable<Json>
          status?: string
          token_emitido?: string | null
          usado_em?: string | null
          usado_por_nome?: string | null
          usado_por_uuid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kevin_pairing_codes_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      kevin_storage: {
        Row: {
          category: string
          checksum: string
          deleted_at: string | null
          entity_version: number
          id: string
          payload: Json | null
          received_at: string
          source_app_id: string
          source_record_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          checksum: string
          deleted_at?: string | null
          entity_version: number
          id?: string
          payload?: Json | null
          received_at?: string
          source_app_id: string
          source_record_id: string
          updated_at?: string
        }
        Update: {
          category?: string
          checksum?: string
          deleted_at?: string | null
          entity_version?: number
          id?: string
          payload?: Json | null
          received_at?: string
          source_app_id?: string
          source_record_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      kevin_sync_queue: {
        Row: {
          criado_em: string
          evento: string
          id: number
          processado_em: string | null
          registro_id: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          evento: string
          id?: number
          processado_em?: string | null
          registro_id: string
          tipo: string
        }
        Update: {
          criado_em?: string
          evento?: string
          id?: number
          processado_em?: string | null
          registro_id?: string
          tipo?: string
        }
        Relationships: []
      }
      kevin_transfer_log: {
        Row: {
          conexao_id: string | null
          criado_em: string
          destino: string
          detalhes: Json | null
          direcao: string
          erro: string | null
          id: string
          operacao: string
          origem: string
          registros: number
          status: string
          tipos: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          conexao_id?: string | null
          criado_em?: string
          destino: string
          detalhes?: Json | null
          direcao: string
          erro?: string | null
          id?: string
          operacao: string
          origem: string
          registros?: number
          status?: string
          tipos?: NonNullable<Json>
        }
        Update: {
          conexao_id?: string | null
          criado_em?: string
          destino?: string
          detalhes?: Json | null
          direcao?: string
          erro?: string | null
          id?: string
          operacao?: string
          origem?: string
          registros?: number
          status?: string
          tipos?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "kevin_transfer_log_conexao_id_fkey"
            columns: ["conexao_id"]
            isOneToOne: false
            referencedRelation: "kevin_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      kevin_v2_admin_commands: {
        Row: {
          approved_by: string | null
          command_type: string
          completed_at: string | null
          created_at: string
          expires_at: string
          id: string
          idempotency_key: string
          payload: NonNullable<Json>
          requested_by: string | null
          result: Json | null
          scopes: string[]
          status: string
          target_app_id: string
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          command_type: string
          completed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          idempotency_key: string
          payload?: NonNullable<Json>
          requested_by?: string | null
          result?: Json | null
          scopes?: string[]
          status?: string
          target_app_id: string
        }
        Update: {
          approved_by?: string | null
          command_type?: string
          completed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          idempotency_key?: string
          payload?: NonNullable<Json>
          requested_by?: string | null
          result?: Json | null
          scopes?: string[]
          status?: string
          target_app_id?: string
        }
        Relationships: []
      }
      kevin_v2_app_identity: {
        Row: {
          app_id: string
          app_name: string
          app_slug: string
          app_version: string
          created_at: string
          singleton: boolean
        }
        ComputedFields: never
        Insert: {
          app_id?: string
          app_name?: string
          app_slug?: string
          app_version?: string
          created_at?: string
          singleton?: boolean
        }
        Update: {
          app_id?: string
          app_name?: string
          app_slug?: string
          app_version?: string
          created_at?: string
          singleton?: boolean
        }
        Relationships: []
      }
      kevin_v2_artifacts: {
        Row: {
          artifact_checksum: string
          artifact_manifest: NonNullable<Json>
          compatibility: NonNullable<Json>
          created_at: string
          id: string
          license_id: string | null
          module_id: string
          module_version: string
          review_status: string
          source_app_id: string
          source_commit_sha: string
        }
        ComputedFields: never
        Insert: {
          artifact_checksum: string
          artifact_manifest: NonNullable<Json>
          compatibility?: NonNullable<Json>
          created_at?: string
          id?: string
          license_id?: string | null
          module_id: string
          module_version: string
          review_status?: string
          source_app_id: string
          source_commit_sha: string
        }
        Update: {
          artifact_checksum?: string
          artifact_manifest?: NonNullable<Json>
          compatibility?: NonNullable<Json>
          created_at?: string
          id?: string
          license_id?: string | null
          module_id?: string
          module_version?: string
          review_status?: string
          source_app_id?: string
          source_commit_sha?: string
        }
        Relationships: []
      }
      kevin_v2_connections: {
        Row: {
          confirmed_at: string | null
          created_at: string
          encrypted_shared_secret: string
          id: string
          last_error_code: string | null
          last_error_message: string | null
          last_seen_at: string | null
          last_successful_sync_at: string | null
          local_app_id: string
          protocol_version: string
          remote_app_id: string
          remote_connection_id: string | null
          remote_name: string
          remote_origin: string
          remote_slug: string | null
          remote_version: string | null
          revoked_at: string | null
          scopes: string[]
          status: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          created_at?: string
          encrypted_shared_secret: string
          id?: string
          last_error_code?: string | null
          last_error_message?: string | null
          last_seen_at?: string | null
          last_successful_sync_at?: string | null
          local_app_id: string
          protocol_version?: string
          remote_app_id: string
          remote_connection_id?: string | null
          remote_name: string
          remote_origin: string
          remote_slug?: string | null
          remote_version?: string | null
          revoked_at?: string | null
          scopes?: string[]
          status?: string
        }
        Update: {
          confirmed_at?: string | null
          created_at?: string
          encrypted_shared_secret?: string
          id?: string
          last_error_code?: string | null
          last_error_message?: string | null
          last_seen_at?: string | null
          last_successful_sync_at?: string | null
          local_app_id?: string
          protocol_version?: string
          remote_app_id?: string
          remote_connection_id?: string | null
          remote_name?: string
          remote_origin?: string
          remote_slug?: string | null
          remote_version?: string | null
          revoked_at?: string | null
          scopes?: string[]
          status?: string
        }
        Relationships: []
      }
      kevin_v2_deliveries: {
        Row: {
          attempts: number
          available_at: string
          connection_id: string
          created_at: string
          delivered_at: string | null
          id: string
          last_error_code: string | null
          last_error_message: string | null
          lease_until: string | null
          outbox_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          available_at?: string
          connection_id: string
          created_at?: string
          delivered_at?: string | null
          id?: string
          last_error_code?: string | null
          last_error_message?: string | null
          lease_until?: string | null
          outbox_id: string
          status?: string
        }
        Update: {
          attempts?: number
          available_at?: string
          connection_id?: string
          created_at?: string
          delivered_at?: string | null
          id?: string
          last_error_code?: string | null
          last_error_message?: string | null
          lease_until?: string | null
          outbox_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "kevin_v2_deliveries_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "kevin_v2_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kevin_v2_deliveries_outbox_id_fkey"
            columns: ["outbox_id"]
            isOneToOne: false
            referencedRelation: "kevin_v2_outbox"
            referencedColumns: ["id"]
          },
        ]
      }
      kevin_v2_files: {
        Row: {
          connection_id: string
          content_type: string
          created_at: string
          direction: string
          file_name: string
          id: string
          object_path: string
          sha256: string
          size_bytes: number
          source_app_id: string
          status: string
          target_app_id: string
          transfer_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          connection_id: string
          content_type: string
          created_at?: string
          direction: string
          file_name: string
          id?: string
          object_path: string
          sha256: string
          size_bytes: number
          source_app_id: string
          status?: string
          target_app_id: string
          transfer_id: string
          verified_at?: string | null
        }
        Update: {
          connection_id?: string
          content_type?: string
          created_at?: string
          direction?: string
          file_name?: string
          id?: string
          object_path?: string
          sha256?: string
          size_bytes?: number
          source_app_id?: string
          status?: string
          target_app_id?: string
          transfer_id?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kevin_v2_files_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "kevin_v2_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      kevin_v2_inbox: {
        Row: {
          applied_at: string | null
          category: string
          checksum: string
          entity_version: number
          error_code: string | null
          event_id: string
          id: string
          operation: string
          received_at: string
          source_app_id: string
          source_record_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          applied_at?: string | null
          category: string
          checksum: string
          entity_version: number
          error_code?: string | null
          event_id: string
          id?: string
          operation: string
          received_at?: string
          source_app_id: string
          source_record_id: string
          status?: string
        }
        Update: {
          applied_at?: string | null
          category?: string
          checksum?: string
          entity_version?: number
          error_code?: string | null
          event_id?: string
          id?: string
          operation?: string
          received_at?: string
          source_app_id?: string
          source_record_id?: string
          status?: string
        }
        Relationships: []
      }
      kevin_v2_learning_snapshots: {
        Row: {
          app_id: string
          commit_sha: string
          created_at: string
          dependency_graph: NonNullable<Json>
          id: string
          manifest: NonNullable<Json>
          repository: string
          scan_status: string
        }
        ComputedFields: never
        Insert: {
          app_id: string
          commit_sha: string
          created_at?: string
          dependency_graph?: NonNullable<Json>
          id?: string
          manifest: NonNullable<Json>
          repository: string
          scan_status?: string
        }
        Update: {
          app_id?: string
          commit_sha?: string
          created_at?: string
          dependency_graph?: NonNullable<Json>
          id?: string
          manifest?: NonNullable<Json>
          repository?: string
          scan_status?: string
        }
        Relationships: []
      }
      kevin_v2_nonces: {
        Row: {
          connection_id: string
          created_at: string
          expires_at: string
          id: number
          nonce: string
        }
        ComputedFields: never
        Insert: {
          connection_id: string
          created_at?: string
          expires_at: string
          id?: number
          nonce: string
        }
        Update: {
          connection_id?: string
          created_at?: string
          expires_at?: string
          id?: number
          nonce?: string
        }
        Relationships: [
          {
            foreignKeyName: "kevin_v2_nonces_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "kevin_v2_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      kevin_v2_outbox: {
        Row: {
          category: string
          checksum: string | null
          created_at: string
          entity_version: number
          event_id: string
          id: string
          occurred_at: string
          operation: string
          payload: NonNullable<Json>
          source_app_id: string
          source_record_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          checksum?: string | null
          created_at?: string
          entity_version?: never
          event_id?: string
          id?: string
          occurred_at?: string
          operation: string
          payload?: NonNullable<Json>
          source_app_id: string
          source_record_id: string
        }
        Update: {
          category?: string
          checksum?: string | null
          created_at?: string
          entity_version?: never
          event_id?: string
          id?: string
          occurred_at?: string
          operation?: string
          payload?: NonNullable<Json>
          source_app_id?: string
          source_record_id?: string
        }
        Relationships: []
      }
      kevin_v2_pairing_codes: {
        Row: {
          code_hash: string
          consumed_at: string | null
          consumed_by_app_id: string | null
          created_at: string
          created_by: string | null
          expires_at: string
          id: string
          requested_scopes: string[]
          status: string
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          consumed_at?: string | null
          consumed_by_app_id?: string | null
          created_at?: string
          created_by?: string | null
          expires_at: string
          id?: string
          requested_scopes?: string[]
          status?: string
        }
        Update: {
          code_hash?: string
          consumed_at?: string | null
          consumed_by_app_id?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string
          id?: string
          requested_scopes?: string[]
          status?: string
        }
        Relationships: []
      }
      kevin_v2_sync_cursors: {
        Row: {
          category: string
          connection_id: string
          cursor_value: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          connection_id: string
          cursor_value?: string | null
          updated_at?: string
        }
        Update: {
          category?: string
          connection_id?: string
          cursor_value?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "kevin_v2_sync_cursors_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "kevin_v2_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      kevin_v2_transfer_history: {
        Row: {
          category: string | null
          connection_id: string | null
          correlation_id: string
          created_at: string
          detail: string | null
          direction: string
          error_code: string | null
          id: string
          item_count: number
          operation: string
          source_app_id: string | null
          status: string
          target_app_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          connection_id?: string | null
          correlation_id: string
          created_at?: string
          detail?: string | null
          direction: string
          error_code?: string | null
          id?: string
          item_count?: number
          operation: string
          source_app_id?: string | null
          status: string
          target_app_id?: string | null
        }
        Update: {
          category?: string | null
          connection_id?: string | null
          correlation_id?: string
          created_at?: string
          detail?: string | null
          direction?: string
          error_code?: string | null
          id?: string
          item_count?: number
          operation?: string
          source_app_id?: string | null
          status?: string
          target_app_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kevin_v2_transfer_history_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "kevin_v2_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          criado_em: string
          id: string
          order_id: string
          sender_id: string
          texto: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          id?: string
          order_id: string
          sender_id: string
          texto: string
        }
        Update: {
          criado_em?: string
          id?: string
          order_id?: string
          sender_id?: string
          texto?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_control: {
        Row: {
          atualizado_em: string
          avaliacoes: boolean
          candidatura: boolean
          disputas: boolean
          entregas: boolean
          id: boolean
          mensagens: boolean
          pagamentos: boolean
          pedidos: boolean
          seguranca: boolean
          sistema: boolean
          som: boolean
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          avaliacoes?: boolean
          candidatura?: boolean
          disputas?: boolean
          entregas?: boolean
          id?: boolean
          mensagens?: boolean
          pagamentos?: boolean
          pedidos?: boolean
          seguranca?: boolean
          sistema?: boolean
          som?: boolean
        }
        Update: {
          atualizado_em?: string
          avaliacoes?: boolean
          candidatura?: boolean
          disputas?: boolean
          entregas?: boolean
          id?: boolean
          mensagens?: boolean
          pagamentos?: boolean
          pedidos?: boolean
          seguranca?: boolean
          sistema?: boolean
          som?: boolean
        }
        Relationships: []
      }
      notification_devices: {
        Row: {
          ativo: boolean
          atualizado_em: string
          criado_em: string
          endpoint: string
          id: string
          subscription: NonNullable<Json>
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          atualizado_em?: string
          criado_em?: string
          endpoint: string
          id?: string
          subscription: NonNullable<Json>
          user_agent?: string | null
          user_id: string
        }
        Update: {
          ativo?: boolean
          atualizado_em?: string
          criado_em?: string
          endpoint?: string
          id?: string
          subscription?: NonNullable<Json>
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          criado_em: string
          dados: NonNullable<Json>
          id: string
          lida: boolean
          mensagem: string
          tipo: string
          titulo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          dados?: NonNullable<Json>
          id?: string
          lida?: boolean
          mensagem: string
          tipo: string
          titulo: string
          user_id: string
        }
        Update: {
          criado_em?: string
          dados?: NonNullable<Json>
          id?: string
          lida?: boolean
          mensagem?: string
          tipo?: string
          titulo?: string
          user_id?: string
        }
        Relationships: []
      }
      order_attachments: {
        Row: {
          criado_em: string
          descricao: string | null
          id: string
          order_id: string
          path: string
          tipo: string
          uploader_id: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          descricao?: string | null
          id?: string
          order_id: string
          path: string
          tipo?: string
          uploader_id: string
        }
        Update: {
          criado_em?: string
          descricao?: string | null
          id?: string
          order_id?: string
          path?: string
          tipo?: string
          uploader_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_attachments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_attachments_uploader_id_fkey"
            columns: ["uploader_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      order_events: {
        Row: {
          autor_id: string | null
          criado_em: string
          id: string
          nota: string | null
          order_id: string
          status: Database["public"]["Enums"]["order_status"]
        }
        ComputedFields: never
        Insert: {
          autor_id?: string | null
          criado_em?: string
          id?: string
          nota?: string | null
          order_id: string
          status: Database["public"]["Enums"]["order_status"]
        }
        Update: {
          autor_id?: string | null
          criado_em?: string
          id?: string
          nota?: string | null
          order_id?: string
          status?: Database["public"]["Enums"]["order_status"]
        }
        Relationships: [
          {
            foreignKeyName: "order_events_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_proposal_events: {
        Row: {
          autor_id: string | null
          criado_em: string
          evento: string
          id: string
          proposal_id: string
          tipo_valor: string | null
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          autor_id?: string | null
          criado_em?: string
          evento: string
          id?: string
          proposal_id: string
          tipo_valor?: string | null
          valor?: number | null
        }
        Update: {
          autor_id?: string | null
          criado_em?: string
          evento?: string
          id?: string
          proposal_id?: string
          tipo_valor?: string | null
          valor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_proposal_events_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "order_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      order_proposals: {
        Row: {
          atualizado_em: string
          criado_em: string
          id: string
          mensagem: string | null
          order_id: string
          prestador_id: string
          status: string
          tipo_valor: string
          tipo_valor_inicial: string
          valor_atual: number | null
          valor_inicial: number | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          criado_em?: string
          id?: string
          mensagem?: string | null
          order_id: string
          prestador_id: string
          status?: string
          tipo_valor: string
          tipo_valor_inicial: string
          valor_atual?: number | null
          valor_inicial?: number | null
        }
        Update: {
          atualizado_em?: string
          criado_em?: string
          id?: string
          mensagem?: string | null
          order_id?: string
          prestador_id?: string
          status?: string
          tipo_valor?: string
          tipo_valor_inicial?: string
          valor_atual?: number | null
          valor_inicial?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_proposals_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          aceito_em: string | null
          atualizado_em: string
          bairro: string | null
          categoria: Database["public"]["Enums"]["order_category"]
          categoria_servico: string | null
          cliente_id: string
          criado_em: string
          descricao: string
          endereco_entrega: string
          endereco_loja: string | null
          entregador_id: string | null
          id: string
          loja: string | null
          observacoes: string | null
          referencia: string | null
          status: Database["public"]["Enums"]["order_status"]
          taxa_servico: number
          teste: boolean
          total: number | null
          valor_estimado_max: number | null
          valor_estimado_min: number | null
          valor_frete: number
          valor_produto: number
          order_category_slug: string | null
        }
        ComputedFields: "order_category_slug"
        Insert: {
          aceito_em?: string | null
          atualizado_em?: string
          bairro?: string | null
          categoria?: Database["public"]["Enums"]["order_category"]
          categoria_servico?: string | null
          cliente_id: string
          criado_em?: string
          descricao: string
          endereco_entrega: string
          endereco_loja?: string | null
          entregador_id?: string | null
          id?: string
          loja?: string | null
          observacoes?: string | null
          referencia?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          taxa_servico?: number
          teste?: boolean
          total?: never
          valor_estimado_max?: number | null
          valor_estimado_min?: number | null
          valor_frete?: number
          valor_produto?: number
        }
        Update: {
          aceito_em?: string | null
          atualizado_em?: string
          bairro?: string | null
          categoria?: Database["public"]["Enums"]["order_category"]
          categoria_servico?: string | null
          cliente_id?: string
          criado_em?: string
          descricao?: string
          endereco_entrega?: string
          endereco_loja?: string | null
          entregador_id?: string | null
          id?: string
          loja?: string | null
          observacoes?: string | null
          referencia?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          taxa_servico?: number
          teste?: boolean
          total?: never
          valor_estimado_max?: number | null
          valor_estimado_min?: number | null
          valor_frete?: number
          valor_produto?: number
        }
        Relationships: [
          {
            foreignKeyName: "orders_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_entregador_id_fkey"
            columns: ["entregador_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          criado_em: string
          id: string
          order_id: string
          ref_externa: string | null
          status: Database["public"]["Enums"]["payment_status"]
          valor: number
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          id?: string
          order_id: string
          ref_externa?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          valor: number
        }
        Update: {
          criado_em?: string
          id?: string
          order_id?: string
          ref_externa?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bairro: string | null
          bloqueado: boolean
          criado_em: string
          id: string
          nome: string
          nota_media: number | null
          suspenso: boolean
          telefone: string | null
          teste: boolean
          tipo: Database["public"]["Enums"]["user_role"]
          total_avaliacoes: number | null
          total_entregas: number
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bairro?: string | null
          bloqueado?: boolean
          criado_em?: string
          id: string
          nome: string
          nota_media?: number | null
          suspenso?: boolean
          telefone?: string | null
          teste?: boolean
          tipo?: Database["public"]["Enums"]["user_role"]
          total_avaliacoes?: number | null
          total_entregas?: number
        }
        Update: {
          avatar_url?: string | null
          bairro?: string | null
          bloqueado?: boolean
          criado_em?: string
          id?: string
          nome?: string
          nota_media?: number | null
          suspenso?: boolean
          telefone?: string | null
          teste?: boolean
          tipo?: Database["public"]["Enums"]["user_role"]
          total_avaliacoes?: number | null
          total_entregas?: number
        }
        Relationships: []
      }
      provider_categories: {
        Row: {
          aprovado_em: string
          aprovado_por: string | null
          categoria_slug: string
          id: string
          qualificacao: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aprovado_em?: string
          aprovado_por?: string | null
          categoria_slug: string
          id?: string
          qualificacao?: string | null
          user_id: string
        }
        Update: {
          aprovado_em?: string
          aprovado_por?: string | null
          categoria_slug?: string
          id?: string
          qualificacao?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_categories_categoria_slug_fkey"
            columns: ["categoria_slug"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["slug"]
          },
        ]
      }
      provider_category_requests: {
        Row: {
          analisado_em: string | null
          analisado_por: string | null
          categorias_aprovadas: string[]
          criado_em: string
          id: string
          itens: NonNullable<Json>
          observacao_admin: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analisado_em?: string | null
          analisado_por?: string | null
          categorias_aprovadas?: string[]
          criado_em?: string
          id?: string
          itens: NonNullable<Json>
          observacao_admin?: string | null
          status?: string
          user_id: string
        }
        Update: {
          analisado_em?: string | null
          analisado_por?: string | null
          categorias_aprovadas?: string[]
          criado_em?: string
          id?: string
          itens?: NonNullable<Json>
          observacao_admin?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comentario: string | null
          comunicacao: number | null
          confiabilidade: number | null
          criado_em: string
          educacao: number | null
          id: string
          nota: number
          order_id: string
          rapidez: number | null
          reviewee_id: string
          reviewer_id: string
        }
        ComputedFields: never
        Insert: {
          comentario?: string | null
          comunicacao?: number | null
          confiabilidade?: number | null
          criado_em?: string
          educacao?: number | null
          id?: string
          nota: number
          order_id: string
          rapidez?: number | null
          reviewee_id: string
          reviewer_id: string
        }
        Update: {
          comentario?: string | null
          comunicacao?: number | null
          confiabilidade?: number | null
          criado_em?: string
          educacao?: number | null
          id?: string
          nota?: number
          order_id?: string
          rapidez?: number | null
          reviewee_id?: string
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_reviewee_id_fkey"
            columns: ["reviewee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      service_categories: {
        Row: {
          ativo: boolean
          criado_em: string
          descricao: string | null
          icone: string
          nome: string
          ordem: number
          slug: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          criado_em?: string
          descricao?: string | null
          icone?: string
          nome: string
          ordem?: number
          slug: string
        }
        Update: {
          ativo?: boolean
          criado_em?: string
          descricao?: string | null
          icone?: string
          nome?: string
          ordem?: number
          slug?: string
        }
        Relationships: []
      }
      user_consents: {
        Row: {
          aceito_em: string
          id: string
          privacidade_versao: string
          termos_versao: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aceito_em?: string
          id?: string
          privacidade_versao: string
          termos_versao: string
          user_id: string
        }
        Update: {
          aceito_em?: string
          id?: string
          privacidade_versao?: string
          termos_versao?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_consents_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_list_category_requests: {
        Args: { _status: string }
        Returns: {
          analisado_em: string
          aprovadas_atuais: string[]
          categorias_aprovadas: string[]
          criado_em: string
          id: string
          itens: Json
          nome: string
          observacao_admin: string
          status: string
          tipo: Database["public"]["Enums"]["user_role"]
          user_id: string
        }[]
      }
      admin_list_group_members: {
        Args: Record<PropertyKey, never>
        Returns: {
          aprovado_em: string
          categoria_slug: string
          nome: string
          user_id: string
        }[]
      }
      admin_remove_provider_category: {
        Args: { _slug: string; _user_id: string }
        Returns: undefined
      }
      decide_category_request: {
        Args: { _aprovadas: string[]; _observacao: string; _request_id: string }
        Returns: undefined
      }
      get_courier_order: { Args: { _order_id: string }; Returns: Json }
      get_order_counterparty_profile: {
        Args: { _order_id: string }
        Returns: {
          id: string
          nome: string
          telefone: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_active_provider: { Args: { _uid: string }; Returns: boolean }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      kevin_v2_apply_storage: {
        Args: {
          p_category: string
          p_checksum: string
          p_deleted_at: string
          p_entity_version: number
          p_payload: Json
          p_source_app_id: string
          p_source_record_id: string
        }
        Returns: string
      }
      list_available_orders: {
        Args: Record<PropertyKey, never>
        Returns: {
          bairro: string
          categoria: Database["public"]["Enums"]["order_category"]
          categoria_servico: string
          criado_em: string
          descricao: string
          id: string
          loja: string
          minha_proposta_status: string
          status: Database["public"]["Enums"]["order_status"]
          valor_estimado_max: number
          valor_estimado_min: number
          valor_frete: number
        }[]
      }
      list_my_proposals: {
        Args: Record<PropertyKey, never>
        Returns: {
          atualizado_em: string
          bairro: string
          categoria: Database["public"]["Enums"]["order_category"]
          categoria_servico: string
          criado_em: string
          id: string
          loja: string
          order_id: string
          pedido_status: Database["public"]["Enums"]["order_status"]
          sou_escolhido: boolean
          status: string
          tipo_valor: string
          tipo_valor_inicial: string
          valor_atual: number
          valor_inicial: number
        }[]
      }
      list_order_proposals: {
        Args: { _order_id: string }
        Returns: {
          atualizado_em: string
          criado_em: string
          historico: Json
          id: string
          mensagem: string
          nota_media: number
          prestador_id: string
          prestador_nome: string
          qualificacao: string
          status: string
          tipo_valor: string
          tipo_valor_inicial: string
          total_avaliacoes: number
          total_entregas: number
          valor_atual: number
          valor_inicial: number
        }[]
      }
      order_category_slug: {
        Args: {
          o: Omit<
            Database["public"]["Tables"]["orders"]["Row"],
            Database["public"]["Tables"]["orders"]["ComputedFields"]
          >
        }
        Returns: string
      }
      select_proposal: { Args: { _proposal_id: string }; Returns: undefined }
      set_notification_control: {
        Args: {
          _avaliacoes: boolean
          _candidatura: boolean
          _disputas: boolean
          _entregas: boolean
          _mensagens: boolean
          _pagamentos: boolean
          _pedidos: boolean
          _seguranca: boolean
          _sistema: boolean
          _som: boolean
        }
        Returns: {
          atualizado_em: string
          avaliacoes: boolean
          candidatura: boolean
          disputas: boolean
          entregas: boolean
          id: boolean
          mensagens: boolean
          pagamentos: boolean
          pedidos: boolean
          seguranca: boolean
          sistema: boolean
          som: boolean
        }
        SetofOptions: {
          from: "*"
          to: "notification_control"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      submit_category_request: { Args: { _itens: Json }; Returns: string }
      submit_proposal: {
        Args: {
          _mensagem: string
          _order_id: string
          _tipo_valor: string
          _valor: number
        }
        Returns: string
      }
      withdraw_proposal: { Args: { _proposal_id: string }; Returns: undefined }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      order_category:
        | "mercado"
        | "farmacia"
        | "padaria"
        | "lojas"
        | "retirada"
        | "favor"
        | "livre"
      order_status:
        | "aguardando_entregador"
        | "aceito"
        | "indo_loja"
        | "em_compra"
        | "compra_finalizada"
        | "em_entrega"
        | "entregue"
        | "confirmado"
        | "cancelado"
        | "em_disputa"
      payment_status: "depositado" | "liberado" | "reembolsado" | "cancelado"
      user_role: "cliente" | "entregador" | "ambos"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      order_category: [
        "mercado",
        "farmacia",
        "padaria",
        "lojas",
        "retirada",
        "favor",
        "livre",
      ],
      order_status: [
        "aguardando_entregador",
        "aceito",
        "indo_loja",
        "em_compra",
        "compra_finalizada",
        "em_entrega",
        "entregue",
        "confirmado",
        "cancelado",
        "em_disputa",
      ],
      payment_status: ["depositado", "liberado", "reembolsado", "cancelado"],
      user_role: ["cliente", "entregador", "ambos"],
    },
  },
} as const
